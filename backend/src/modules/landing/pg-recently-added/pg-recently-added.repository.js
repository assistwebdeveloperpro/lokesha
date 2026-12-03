const { db } = require("../../../config/db");
const { whereCity } = require("../property-search/property-search.filters");

const TABLE = "pg_recently_added";
const PG_PROPERTY_TYPE = "pg";

// Entries whose PG is still published, narrowed by the optional city
function visibleEntries(filters = {}) {
  const query = db(`${TABLE} as sp`)
    .join("properties as p", "p.id", "sp.property_id")
    .where("p.status", "published")
    .where("p.property_type", PG_PROPERTY_TYPE)
    .whereNull("p.deleted_at");

  if (filters.city) whereCity(query, filters.city);
  return query;
}

async function findVisibleEntries(filters, { limit, offset }) {
  return visibleEntries(filters)
    .select("sp.property_id")
    .orderBy("sp.sort_order", "asc")
    .orderBy("sp.created_at", "asc")
    .limit(limit)
    .offset(offset);
}

async function countVisibleEntries(filters) {
  const [{ count }] = await visibleEntries(filters).count({ count: "*" });
  return Number(count);
}

module.exports = { findVisibleEntries, countVisibleEntries };
