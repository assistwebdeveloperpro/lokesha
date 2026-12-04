const { db } = require("../../../config/db");
const { whereCity } = require("../property-search/property-search.filters");

const TABLE = "featured_properties";

// Entries of one featured type whose property is still published, narrowed by the optional listing type and city
function visibleEntries(featuredType, propertyTypes, filters = {}) {
  const query = db(`${TABLE} as fp`)
    .join("properties as p", "p.id", "fp.property_id")
    .where("fp.property_type", featuredType)
    .where("p.status", "published")
    .whereIn("p.property_type", propertyTypes)
    .whereNull("p.deleted_at");

  if (filters.listingType) query.where("p.listing_type", filters.listingType);
  if (filters.city) whereCity(query, filters.city);
  return query;
}

async function findVisibleEntries(featuredType, propertyTypes, filters, { limit, offset }) {
  return visibleEntries(featuredType, propertyTypes, filters)
    .select("fp.property_id")
    .orderBy("fp.sort_order", "asc")
    .orderBy("fp.created_at", "asc")
    .limit(limit)
    .offset(offset);
}

async function countVisibleEntries(featuredType, propertyTypes, filters) {
  const [{ count }] = await visibleEntries(featuredType, propertyTypes, filters).count({ count: "*" });
  return Number(count);
}

module.exports = { findVisibleEntries, countVisibleEntries };
