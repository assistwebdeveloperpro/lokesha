const { db } = require("../../../config/db");
const { CATEGORY_TO_DB } = require("../property-search/property-search.constants");
const { whereCity, normalizedSql } = require("../property-search/property-search.filters");

const GROUP_KEY = "coalesce(p.listing_group_id, p.builder_project_id, p.id)";
const LOCALITY_KEY = normalizedSql("p.locality");

async function findLocalityCounts({ listingType, category, city, limit }) {
  const query = db("properties as p")
    .where({ "p.status": "published", "p.listing_type": listingType, "p.property_type": CATEGORY_TO_DB[category] })
    .whereRaw(`${LOCALITY_KEY} <> ''`)
    .groupByRaw(LOCALITY_KEY)
    .select(
      db.raw("(array_agg(p.locality order by p.listing_number))[1] as locality"),
      db.raw(`count(distinct ${GROUP_KEY}) as property_count`)
    )
    .orderBy("property_count", "desc")
    .orderBy("locality", "asc");

  if (city) whereCity(query, city);
  if (limit) query.limit(limit);
  return query;
}

module.exports = { findLocalityCounts };
