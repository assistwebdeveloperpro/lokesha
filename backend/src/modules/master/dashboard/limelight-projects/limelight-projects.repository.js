const { db } = require("../../../../config/db");
const { PRICE_MIN_SQL, PRICE_MAX_SQL } = require("../../../landing/property-search/property-search.filters");
const { BUILDER_LISTED_BY, LIMELIGHT_PROPERTY_TYPES } = require("./limelight-projects.constants");
const { havingAllConditions } = require("./limelight-projects.filters");

const TABLE = "limelight_projects";

const firstOf = (column, alias) => db.raw(`(array_agg(${column} order by p.listing_number))[1] as ${alias}`);

// Published residential and commercial builder properties, the only ones a project can be featured through
function eligibleQuery() {
  return db("properties as p")
    .join("builder_projects as bp", "bp.id", "p.builder_project_id")
    .leftJoin("builder_listing_details as bld", "bld.property_id", "p.id")
    .where("p.status", "published")
    .whereIn("p.property_type", LIMELIGHT_PROPERTY_TYPES)
    .whereIn("p.listed_by", BUILDER_LISTED_BY);
}

async function findEligibleProjects(filters, { limit, offset }) {
  const query = eligibleQuery()
    .leftJoin(`${TABLE} as sp`, "sp.builder_project_id", "bp.id")
    .groupBy("bp.id", "sp.id")
    .select(
      "bp.id as project_id",
      "bp.project_name",
      "bp.developer_name",
      db.raw("(sp.id is not null) as already_added"),
      firstOf("p.locality", "locality"),
      firstOf("p.city", "city"),
      firstOf("p.listed_by", "listed_by"),
      firstOf("p.construction_status", "construction_status"),
      db.raw("min(p.listing_number) as listing_number"),
      db.raw("array_agg(p.id order by p.listing_number) as member_ids"),
      db.raw(`min(${PRICE_MIN_SQL}) as price_min`),
      db.raw(`max(${PRICE_MAX_SQL}) as price_max`)
    )
    .orderByRaw("max(coalesce(p.published_at, p.created_at)) desc")
    .orderBy("bp.id")
    .limit(limit)
    .offset(offset);

  return havingAllConditions(query, filters);
}

async function countEligibleProjects(filters) {
  const matches = havingAllConditions(eligibleQuery().groupBy("bp.id").select("bp.id"), filters);
  const [{ count }] = await db.from(matches.as("matches")).count({ count: "*" });
  return Number(count);
}

// Every selected project with whether it still has a published property
async function findEntries({ propertyType } = {}) {
  const query = db(`${TABLE} as sp`)
    .join("builder_projects as bp", "bp.id", "sp.builder_project_id")
    .leftJoin("properties as p", "p.builder_project_id", "bp.id")
    .leftJoin("builder_listing_details as bld", function joinDetails() {
      this.on("bld.property_id", "p.id").andOn(db.raw("p.status = 'published'"));
    })
    .groupBy("sp.id", "bp.id")
    .select(
      "bp.id as project_id",
      "bp.project_name",
      "bp.developer_name",
      "sp.sort_order",
      db.raw("count(p.id) filter (where p.status = 'published') > 0 as is_visible"),
      firstOf("p.locality", "locality"),
      firstOf("p.city", "city"),
      db.raw("array_agg(p.id order by p.listing_number) filter (where p.id is not null) as member_ids"),
      db.raw(`min(${PRICE_MIN_SQL}) filter (where p.status = 'published') as price_min`),
      db.raw(`max(${PRICE_MAX_SQL}) filter (where p.status = 'published') as price_max`)
    )
    .orderBy("sp.sort_order", "asc")
    .orderBy("sp.created_at", "asc");

  if (propertyType) query.havingRaw("bool_or(p.property_type = ?)", [propertyType]);

  return query;
}

async function findEligibleProjectIds(projectIds) {
  const rows = await eligibleQuery().whereIn("bp.id", projectIds).distinct("bp.id");
  return rows.map(({ id }) => id);
}

async function findMaxSortOrder(executor) {
  const row = await executor(TABLE).max({ max: "sort_order" }).first();
  return Number(row?.max ?? 0);
}

// Returns the project ids that were really added, already selected ones are skipped
async function insertEntries(projectIds, adminId) {
  return db.transaction(async (trx) => {
    const start = await findMaxSortOrder(trx);
    const rows = projectIds.map((projectId, index) => ({
      builder_project_id: projectId,
      sort_order: start + index + 1,
      added_by_admin_id: adminId,
    }));

    const inserted = await trx(TABLE)
      .insert(rows)
      .onConflict("builder_project_id")
      .ignore()
      .returning("builder_project_id");

    return inserted.map(({ builder_project_id: id }) => id);
  });
}

async function deleteEntry(projectId) {
  return db(TABLE).where({ builder_project_id: projectId }).del();
}

// Locks the rows so two admins cannot save an order at the same moment
async function replaceOrder(projectIds) {
  return db.transaction(async (trx) => {
    const current = await trx(TABLE)
      .forUpdate()
      .select("builder_project_id")
      .orderBy("sort_order", "asc")
      .orderBy("created_at", "asc");
    const currentIds = current.map(({ builder_project_id: id }) => id);
    const known = new Set(currentIds);
    const submitted = new Set(projectIds);
    const isValidSubset = submitted.size === projectIds.length && projectIds.every((id) => known.has(id));
    if (!isValidSubset) return false;

    // A filtered tab sends only its own projects, so they are re-ordered within their existing slots
    const queue = [...projectIds];
    const fullOrder = currentIds.map((id) => (submitted.has(id) ? queue.shift() : id));

    await Promise.all(
      fullOrder.map((projectId, index) =>
        trx(TABLE)
          .where({ builder_project_id: projectId })
          .update({ sort_order: index + 1, updated_at: trx.fn.now() })
      )
    );
    return true;
  });
}

module.exports = {
  findEligibleProjects,
  countEligibleProjects,
  findEntries,
  findEligibleProjectIds,
  insertEntries,
  deleteEntry,
  replaceOrder,
};
