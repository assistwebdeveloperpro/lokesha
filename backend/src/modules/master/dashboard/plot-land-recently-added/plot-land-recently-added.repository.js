const { db } = require("../../../../config/db");
const { PRICE_MIN_SQL, PRICE_MAX_SQL } = require("../../../landing/property-search/property-search.filters");
const { PLOT_LAND_PROPERTY_TYPES, LISTED_BY_FILTERS } = require("./plot-land-recently-added.constants");

const TABLE = "plot_land_recently_added";

const escapeLike = (value) => value.replace(/[\\%_]/g, "\\$&");
const contains = (value) => `%${escapeLike(value)}%`;

const CARD_COLUMNS = [
  "p.id as property_id",
  "p.title",
  "p.listing_number",
  "p.locality",
  "p.city",
  "p.listed_by",
  db.raw("coalesce(u.name, a.name) as lister_name"),
  db.raw(`${PRICE_MIN_SQL} as price_min`),
  db.raw(`${PRICE_MAX_SQL} as price_max`),
];

// Published plots and lands of every role, the only ones that can be made recently added
function eligibleQuery() {
  return db("properties as p")
    .leftJoin("builder_listing_details as bld", "bld.property_id", "p.id")
    .leftJoin("users as u", "u.id", "p.user_id")
    .leftJoin("admins as a", "a.id", "p.admin_id")
    .where("p.status", "published")
    .whereIn("p.property_type", PLOT_LAND_PROPERTY_TYPES)
    .whereNull("p.deleted_at");
}

function applyFilters(query, { keyword, city, locality, listedBy }) {
  if (keyword) {
    const pattern = contains(keyword);
    query.whereRaw("(p.title ilike ? or p.listing_number::text ilike ?)", [pattern, pattern]);
  }
  if (city) query.whereRaw("p.city ilike ?", [contains(city)]);
  if (locality) query.whereRaw("p.locality ilike ?", [contains(locality)]);
  if (listedBy) query.whereIn("p.listed_by", LISTED_BY_FILTERS[listedBy]);
  return query;
}

async function findEligibleProperties(filters, { limit, offset }) {
  return applyFilters(eligibleQuery(), filters)
    .leftJoin(`${TABLE} as sp`, "sp.property_id", "p.id")
    .select(...CARD_COLUMNS, db.raw("(sp.id is not null) as already_added"))
    .orderByRaw("coalesce(p.published_at, p.created_at) desc")
    .orderBy("p.id")
    .limit(limit)
    .offset(offset);
}

async function countEligibleProperties(filters) {
  const [{ count }] = await applyFilters(eligibleQuery(), filters).count({ count: "*" });
  return Number(count);
}

// Every selected plot or land with whether it is still published
async function findEntries() {
  return db(`${TABLE} as sp`)
    .join("properties as p", "p.id", "sp.property_id")
    .leftJoin("builder_listing_details as bld", "bld.property_id", "p.id")
    .leftJoin("users as u", "u.id", "p.user_id")
    .leftJoin("admins as a", "a.id", "p.admin_id")
    .select(
      ...CARD_COLUMNS,
      "sp.sort_order",
      db.raw("(p.status = 'published' and p.deleted_at is null) as is_visible")
    )
    .orderBy("sp.sort_order", "asc")
    .orderBy("sp.created_at", "asc");
}

async function findEligiblePropertyIds(propertyIds) {
  const rows = await eligibleQuery().whereIn("p.id", propertyIds).select("p.id");
  return rows.map(({ id }) => id);
}

async function findMaxSortOrder(executor) {
  const row = await executor(TABLE).max({ max: "sort_order" }).first();
  return Number(row?.max ?? 0);
}

// Returns the property ids that were really added, already selected ones are skipped
async function insertEntries(propertyIds) {
  return db.transaction(async (trx) => {
    const start = await findMaxSortOrder(trx);
    const rows = propertyIds.map((propertyId, index) => ({
      property_id: propertyId,
      sort_order: start + index + 1,
    }));

    const inserted = await trx(TABLE).insert(rows).onConflict("property_id").ignore().returning("property_id");
    return inserted.map(({ property_id: id }) => id);
  });
}

async function deleteEntry(propertyId) {
  return db(TABLE).where({ property_id: propertyId }).del();
}

// Locks the rows so two admins cannot save an order at the same moment
async function replaceOrder(propertyIds) {
  return db.transaction(async (trx) => {
    const current = await trx(TABLE)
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
        trx(TABLE).where({ property_id: propertyId }).update({ sort_order: index + 1, updated_at: trx.fn.now() })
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
