const { db } = require("../../../config/db");
const { whereCity } = require("../property-search/property-search.filters");

const TABLE = "plot_land_recently_added";
const PLOT_LAND_PROPERTY_TYPES = ["plot", "land"];

// Entries whose plot or land is still published, narrowed by the optional listing type and city
function visibleEntries(filters = {}) {
  const query = db(`${TABLE} as sp`)
    .join("properties as p", "p.id", "sp.property_id")
    .where("p.status", "published")
    .whereIn("p.property_type", PLOT_LAND_PROPERTY_TYPES)
    .whereNull("p.deleted_at");

  if (filters.listingType) query.where("p.listing_type", filters.listingType);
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

module.exports = { PLOT_LAND_PROPERTY_TYPES, findVisibleEntries, countVisibleEntries };
