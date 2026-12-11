const { db } = require("../../../../config/db");
const { PRICE_MIN_SQL, PRICE_MAX_SQL } = require("../../../landing/property-search/property-search.filters");
const { FEATURED_TYPES } = require("./featured-properties.config");

const TABLE = "featured_properties";

const escapeLike = (value) => value.replace(/[\\%_]/g, "\\$&");
const contains = (value) => `%${escapeLike(value)}%`;

function cardColumns({ nameColumn }) {
  return [
    "p.id as property_id",
    db.raw(`${nameColumn} as name`),
    "p.listing_number",
    "p.locality",
    "p.city",
    db.raw("coalesce(u.name, a.name) as lister_name"),
    db.raw(`${PRICE_MIN_SQL} as price_min`),
    db.raw(`${PRICE_MAX_SQL} as price_max`),
  ];
}

// Properties joined with everything the card columns and filters read
function propertyCardQuery(config, baseQuery) {
  return config
    .joinTypeTables(baseQuery.leftJoin("builder_listing_details as bld", "bld.property_id", "p.id"))
    .leftJoin("users as u", "u.id", "p.user_id")
    .leftJoin("admins as a", "a.id", "p.admin_id");
}

// Published properties of every lister, the only ones that can be made featured
function eligibleQuery(config) {
  const query = propertyCardQuery(config, db("properties as p"))
    .where("p.status", "published")
    .whereIn("p.property_type", config.propertyTypes)
    .whereNull("p.deleted_at");

  if (config.eligibleListedBy) query.whereIn("p.listed_by", config.eligibleListedBy);
  return query;
}

function applyFilters(query, config, filters) {
  const { keyword, city, locality } = filters;
  if (keyword) {
    const pattern = contains(keyword);
    query.whereRaw(`(${config.nameColumn} ilike ? or p.listing_number::text ilike ?)`, [pattern, pattern]);
  }
  if (city) query.whereRaw("p.city ilike ?", [contains(city)]);
  if (locality) query.whereRaw("p.locality ilike ?", [contains(locality)]);
  config.applyTypeFilters(query, filters);
  return query;
}

async function findEligibleProperties(featuredType, filters, { limit, offset }) {
  const config = FEATURED_TYPES[featuredType];

  return applyFilters(eligibleQuery(config), config, filters)
    .leftJoin(`${TABLE} as fp`, function joinFeatured() {
      this.on("fp.property_id", "p.id").andOn("fp.property_type", db.raw("?", [featuredType]));
    })
    .select(...cardColumns(config), db.raw("(fp.id is not null) as already_added"))
    .orderByRaw("coalesce(p.published_at, p.created_at) desc")
    .orderBy("p.id")
    .limit(limit)
    .offset(offset);
}

async function countEligibleProperties(featuredType, filters) {
  const config = FEATURED_TYPES[featuredType];
  const [{ count }] = await applyFilters(eligibleQuery(config), config, filters).count({ count: "*" });
  return Number(count);
}

// Every selected property of the type with whether it is still published
async function findEntries(featuredType) {
  const config = FEATURED_TYPES[featuredType];

  return propertyCardQuery(config, db(`${TABLE} as fp`).join("properties as p", "p.id", "fp.property_id"))
    .where("fp.property_type", featuredType)
    .select(
      ...cardColumns(config),
      "fp.sort_order",
      db.raw("(p.status = 'published' and p.deleted_at is null) as is_visible")
    )
    .orderBy("fp.sort_order", "asc")
    .orderBy("fp.created_at", "asc");
}

async function findEligiblePropertyIds(featuredType, propertyIds) {
  const rows = await eligibleQuery(FEATURED_TYPES[featuredType]).whereIn("p.id", propertyIds).select("p.id");
  return rows.map(({ id }) => id);
}

async function findMaxSortOrder(executor, featuredType) {
  const row = await executor(TABLE).where({ property_type: featuredType }).max({ max: "sort_order" }).first();
  return Number(row?.max ?? 0);
}

// Returns the property ids that were really added, already selected ones are skipped
async function insertEntries(featuredType, propertyIds) {
  return db.transaction(async (trx) => {
    const start = await findMaxSortOrder(trx, featuredType);
    const rows = propertyIds.map((propertyId, index) => ({
      property_type: featuredType,
      property_id: propertyId,
      sort_order: start + index + 1,
    }));

    const inserted = await trx(TABLE)
      .insert(rows)
      .onConflict(["property_type", "property_id"])
      .ignore()
      .returning("property_id");
    return inserted.map(({ property_id: id }) => id);
  });
}

async function deleteEntry(featuredType, propertyId) {
  return db(TABLE).where({ property_type: featuredType, property_id: propertyId }).del();
}

// Locks the rows so two admins cannot save an order at the same moment
async function replaceOrder(featuredType, propertyIds) {
  return db.transaction(async (trx) => {
    const current = await trx(TABLE)
      .where({ property_type: featuredType })
      .forUpdate()
      .select("property_id")
      .orderBy("sort_order", "asc")
      .orderBy("created_at", "asc");
    const currentIds = current.map(({ property_id: id }) => id);
    const known = new Set(currentIds);
    const submitted = new Set(propertyIds);
    const isValidSubset = submitted.size === propertyIds.length && propertyIds.every((id) => known.has(id));
    if (!isValidSubset) return false;

    // A partial list is re-ordered within its existing slots
    const queue = [...propertyIds];
    const fullOrder = currentIds.map((id) => (submitted.has(id) ? queue.shift() : id));

    await Promise.all(
      fullOrder.map((propertyId, index) =>
        trx(TABLE)
          .where({ property_type: featuredType, property_id: propertyId })
          .update({ sort_order: index + 1, updated_at: trx.fn.now() })
      )
    );
    return true;
  });
}

module.exports = {
  findEligibleProperties,
  countEligibleProperties,
  findEntries,
  findEligiblePropertyIds,
  insertEntries,
  deleteEntry,
  replaceOrder,
};
