async function findUserRole(trx, userId) {
  const user = await trx("users").where({ id: userId }).first("role");
  return user?.role ?? null;
}

// trx is the caller's transaction, so the admin notification is saved with the requirement
async function createRequirement(trx, userId, data) {
  const [row] = await trx("property_requirements")
    .insert({
      user_id: userId,
      listing_type: data.listingType,
      property_type: data.propertyType,
      city: data.city,
      localities: data.localities,
      sub_types: data.subTypes,
      budget_min: data.budgetMin,
      budget_max: data.budgetMax,
      construction_status: data.constructionStatus,
      area_min: data.areaMin,
      area_max: data.areaMax,
      bedrooms: data.bedrooms,
      submitted_as: data.submittedAs,
      whatsapp_updates: data.whatsappUpdates,
      requirement: data.requirement,
    })
    .returning(["id", "created_at"]);

  return row;
}

module.exports = { createRequirement, findUserRole };
