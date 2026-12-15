const repository = require("./property-requirements.repository");

// Postgres returns bigint as a string
const toNumberOrNull = (value) => (value === null ? null : Number(value));

const toRequirement =(row) => ({
  id: row.id,
  user: { name: row.user_name, email: row.user_email, mobile: row.user_mobile },
  requirement: row.requirement,
  listingType: row.listing_type,
  propertyType: row.property_type,
  subTypes: row.sub_types,
  localities: row.localities,
  city: row.city,
  budgetMin: toNumberOrNull(row.budget_min),
  budgetMax: toNumberOrNull(row.budget_max),
  constructionStatus: row.construction_status,
  areaMin: row.area_min,
  areaMax: row.area_max,
  bedrooms: row.bedrooms,
  submittedAs: row.submitted_as,
  whatsappUpdates: row.whatsapp_updates,
  createdAt: row.created_at,
});

async function listRequirements(query) {
  const [rows, total] = await Promise.all([
    repository.findRequirements(query),
    repository.countRequirements(query),
  ]);

  return { items: rows.map(toRequirement), page: query.page, limit: query.limit, total };
}

module.exports = { listRequirements };
