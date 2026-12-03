const { db } = require("../../../config/db");
const { whereCity } = require("../property-search/property-search.filters");

const TABLE = "pg_top_owners";
const PG_PROPERTY_TYPE = "pg";

// A posting user owns their PGs, staff post for an owner who is told apart by the contact mobile
const ownerKeySql = (property, contact) => `coalesce(${property}.user_id::text, ${contact}.mobile_number, ${property}.admin_id::text)`;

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

// The published PGs of the same owner, the selected one included so the count is never below 1
const totalPgSql = `(
  select count(*) from properties x
  left join property_owner_contacts xc on xc.property_id = x.id
  where x.property_type = '${PG_PROPERTY_TYPE}' and x.status = 'published' and x.deleted_at is null
    and ${ownerKeySql("x", "xc")} = ${ownerKeySql("p", "poc")}
) as total_pg`;

async function findVisibleEntries(filters, { limit, offset }) {
  return visibleEntries(filters)
    .leftJoin("property_owner_contacts as poc", "poc.property_id", "p.id")
    .select("sp.property_id", db.raw(totalPgSql))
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
