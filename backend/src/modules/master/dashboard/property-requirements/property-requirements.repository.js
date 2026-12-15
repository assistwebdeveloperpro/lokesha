const { db } = require("../../../../config/db");

function escapeIlikePattern(value) {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

const SEARCH_COLUMNS = ["u.name", "u.email", "u.mobile_number", "r.requirement", "r.city"];

function applySearch(query, search) {
  const pattern = `%${escapeIlikePattern(search)}%`;

  query.where((builder) => {
    SEARCH_COLUMNS.forEach((column) => builder.orWhere(column, "ilike", pattern));
    builder.orWhereRaw("array_to_string(r.localities, ', ') ilike ?", [pattern]);
  });
}

function applyFilters(
  query,
  { search, listingType, propertyType, subType, constructionStatus, city, locality, dateFrom, dateTo },
) {
  if (listingType) query.where("r.listing_type", listingType);
  if (propertyType) query.where("r.property_type", propertyType);
  if (subType) query.whereRaw("? = any(r.sub_types)", [subType]);
  if (constructionStatus) query.where("r.construction_status", constructionStatus);
  if (city) query.where("r.city", "ilike", `%${escapeIlikePattern(city)}%`);
  if (locality) {
    query.whereRaw("array_to_string(r.localities, ', ') ilike ?", [`%${escapeIlikePattern(locality)}%`]);
  }
  if (dateFrom) query.where("r.created_at", ">=", dateFrom);
  // The end date is inclusive, so the range stops before the next day starts
  if (dateTo) query.whereRaw("r.created_at < (?::date + interval '1 day')", [dateTo]);
  if (search) applySearch(query, search);

  return query;
}

function baseQuery() {
  return db("property_requirements as r").join("users as u", "u.id", "r.user_id");
}

async function findRequirements(filters) {
  const { page, limit } = filters;

  return applyFilters(baseQuery(), filters)
    .orderBy("r.created_at", "desc")
    .orderBy("r.id", "desc")
    .limit(limit)
    .offset((page - 1) * limit)
    .select(
      "r.id",
      "r.listing_type",
      "r.property_type",
      "r.sub_types",
      "r.localities",
      "r.city",
      "r.requirement",
      "r.budget_min",
      "r.budget_max",
      "r.construction_status",
      "r.area_min",
      "r.area_max",
      "r.bedrooms",
      "r.submitted_as",
      "r.whatsapp_updates",
      "r.created_at",
      "u.name as user_name",
      "u.email as user_email",
      "u.mobile_number as user_mobile"
    );
}

async function countRequirements(filters) {
  const row = await applyFilters(baseQuery(), filters).count({ total: "r.id" }).first();
  return Number(row.total);
}

module.exports = { findRequirements, countRequirements };
