const { db } = require("../../../../config/db");
const readRepository = require("../../../shared/property/repositories/property-read.repository");
const { MANAGE_STATUSES } = require("./manage-properties.validation");

const SOURCE_FILTERS = {
  admin: (query) => query.whereNotNull("p.admin_id"),
  user: (query) => query.whereNotNull("p.user_id"),
};

function escapeIlikePattern(value) {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

function applyFilters(query, { status, listingType, propertyType, source, projectName, role, city, locality }) {
  query.whereNull("p.deleted_at");
  if (status) query.where("p.status", status);
  else if (source !== "admin") query.whereIn("p.status", MANAGE_STATUSES);
  if (listingType) query.where("p.listing_type", listingType);
  if (propertyType) query.where("p.property_type", propertyType);
  if (source) SOURCE_FILTERS[source](query);
  if (projectName) {
    query.where("p.project_name", "ilike", `%${escapeIlikePattern(projectName)}%`);
  }
  if (role) query.where("p.listed_by", role);
  if (city) query.where("p.city", city);
  if (locality) query.where("p.locality", locality);
  return query;
}

const OWNER_COLUMNS = {
  admin_id: "p.admin_id",
  listed_by: "p.listed_by",
  user_name: "u.name",
  admin_name: "a.name",
  owner_name: "coalesce(u.name, a.name)",
  owner_email: "u.email",
  owner_mobile: "coalesce(u.mobile_number, a.mobile_number)",
};

async function findListings(filters) {
  const query = applyFilters(db("properties as p"), filters)
    .leftJoin("users as u", "u.id", "p.user_id")
    .leftJoin("admins as a", "a.id", "p.admin_id");

  return readRepository.selectGroupedListings(query, filters, OWNER_COLUMNS);
}

async function countListings(filters) {
  return readRepository.countGroupedListings(applyFilters(db("properties as p"), filters));
}

async function findDistinctValues(column, source) {
  const rows = await applyFilters(db("properties as p"), { source })
    .whereNotNull(column)
    .where(column, "<>", "")
    .distinct(`${column} as value`)
    .orderBy("value");

  return rows.map((row) => row.value);
}

const findCities = (source) => findDistinctValues("p.city", source);
const findLocalities = (source) => findDistinctValues("p.locality", source);

module.exports = { findListings, countListings, findCities, findLocalities };
