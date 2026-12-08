const repository = require("./property-requirements.repository");

const toRequirement = (row) => ({
  id: row.id,
  user: { name: row.user_name, email: row.user_email, mobile: row.user_mobile },
  requirement: row.requirement,
  listingType: row.listing_type,
  propertyType: row.property_type,
  subTypes: row.sub_types,
  localities: row.localities,
  city: row.city,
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
