const { db } = require("../../../config/db");
const { whereCity } = require("../property-search/property-search.filters");

const GROUP_KEY = "coalesce(p.listing_group_id, p.builder_project_id, p.id)";

async function findSnapshotCounts({ city, propertyType, budgetLimit }) {
  const query = db("properties as p")
    .where({ "p.status": "published", "p.listing_type": "sale", "p.property_type": propertyType })
    .select(
      db.raw(`count(distinct ${GROUP_KEY}) as total`),
      db.raw(`count(distinct ${GROUP_KEY}) filter (where p.price <= ?) as under_budget`, [budgetLimit]),
      db.raw(`count(distinct ${GROUP_KEY}) filter (where p.construction_status = 'ready-to-move') as ready_to_move`),
      db.raw(
        `count(distinct ${GROUP_KEY}) filter (where p.construction_status = 'under-construction') as under_construction`
      )
    )
    .first();

  if (city) whereCity(query, city);
  return query;
}

module.exports = { findSnapshotCounts };
