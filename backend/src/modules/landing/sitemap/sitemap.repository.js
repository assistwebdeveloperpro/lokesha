const { db } = require("../../../config/db");
const { whereCity, normalizedSql } = require("../property-search/property-search.filters");
const { whereNotExpired } = require("../../shared/subscription/utils/listing-expiry.util");

const GROUP_KEY = "coalesce(p.listing_group_id, p.builder_project_id, p.id)";
const CITY_KEY = normalizedSql("p.city");
const LOCALITY_KEY = normalizedSql("p.locality");
const PROJECT_KEY = normalizedSql("coalesce(bp.project_name, p.project_name)");

function publishedProperties() {
  return whereNotExpired(db("properties as p").where("p.status", "published"));
}

// One row per city, property type and listing type
async function findCityCounts() {
  return publishedProperties()
    .whereRaw(`${CITY_KEY} <> ''`)
    .groupByRaw(CITY_KEY)
    .groupBy("p.property_type", "p.listing_type")
    .select(
      db.raw("(array_agg(p.city order by p.listing_number))[1] as city"),
      "p.property_type",
      "p.listing_type",
      db.raw(`count(distinct ${GROUP_KEY}) as property_count`)
    )
    .orderBy("city", "asc");
}

async function findLocalityCounts({ city } = {}) {
  const query = publishedProperties()
    .whereRaw(`${LOCALITY_KEY} <> ''`)
    .groupByRaw(`${CITY_KEY}, ${LOCALITY_KEY}`)
    .groupBy("p.property_type", "p.listing_type")
    .select(
      db.raw("(array_agg(p.city order by p.listing_number))[1] as city"),
      db.raw("(array_agg(p.locality order by p.listing_number))[1] as locality"),
      "p.property_type",
      "p.listing_type",
      db.raw(`count(distinct ${GROUP_KEY}) as property_count`)
    )
    .orderBy("locality", "asc");

  if (city) whereCity(query, city);
  return query;
}

// One row per locality, listing type, sub type, construction status and bedroom count of residential homes
async function findResidentialCounts({ city }) {
  const query = publishedProperties()
    .join("property_sub_types as st", "st.id", "p.property_sub_type_id")
    .leftJoin("residential_properties as rp", "rp.property_id", "p.id")
    .where("p.property_type", "residential")
    .whereRaw(`${LOCALITY_KEY} <> ''`)
    .groupByRaw(`${CITY_KEY}, ${LOCALITY_KEY}`)
    .groupBy("p.listing_type", "st.slug", "p.construction_status", "rp.bedrooms")
    .select(
      db.raw("(array_agg(p.locality order by p.listing_number))[1] as locality"),
      "p.listing_type",
      "st.slug as sub_type",
      "p.construction_status",
      "rp.bedrooms",
      db.raw(`count(distinct ${GROUP_KEY}) as property_count`)
    )
    .orderBy("locality", "asc");

  whereCity(query, city);
  return query;
}

// One row per project, property type and listing type, with its developer
async function findProjects({ city }) {
  const query = publishedProperties()
    .leftJoin("builder_projects as bp", "bp.id", "p.builder_project_id")
    .whereRaw(`${PROJECT_KEY} <> ''`)
    .groupByRaw(PROJECT_KEY)
    .groupBy("p.property_type", "p.listing_type")
    .select(
      db.raw("(array_agg(coalesce(bp.project_name, p.project_name) order by p.listing_number))[1] as project"),
      db.raw("(array_agg(bp.developer_name order by p.listing_number))[1] as developer"),
      db.raw("(array_agg(p.locality order by p.listing_number))[1] as locality"),
      "p.property_type",
      "p.listing_type",
      db.raw(`count(distinct ${GROUP_KEY}) as property_count`)
    )
    .orderBy("project", "asc");

  whereCity(query, city);
  return query;
}

function cityProperties(city) {
  const query = publishedProperties();
  whereCity(query, city);
  return query;
}

async function countCityProperties({ city }) {
  const row = await cityProperties(city).count({ total: "p.id" }).first();
  return Number(row.total);
}

// Newest first, ordered by the permanent listing number so pages stay stable
async function findCityProperties({ city, limit, offset }) {
  return cityProperties(city)
    .join("property_sub_types as st", "st.id", "p.property_sub_type_id")
    .leftJoin("residential_properties as rp", "rp.property_id", "p.id")
    .select(
      "p.listing_number",
      "p.property_type",
      "p.listing_type",
      "p.locality",
      "p.city",
      "st.name as sub_type_name",
      "rp.bedrooms"
    )
    .orderBy("p.listing_number", "desc")
    .limit(limit)
    .offset(offset);
}

async function countListings() {
  const row = await publishedProperties().count({ total: "p.id" }).first();
  return Number(row.total);
}

// Ordered by the permanent listing number so pages stay stable between requests
async function findListings({ limit, offset }) {
  return publishedProperties()
    .select("p.listing_number", "p.updated_at")
    .orderBy("p.listing_number", "asc")
    .limit(limit)
    .offset(offset);
}

module.exports = {
  findCityCounts,
  findLocalityCounts,
  findResidentialCounts,
  findProjects,
  countCityProperties,
  findCityProperties,
  countListings,
  findListings,
};
