const { db } = require("../../../config/db");
const repository = require("./property-requirement.repository");
const adminNotifications = require("../../master/dashboard/admin-notifications/admin-notifications.service");
const { REQUIREMENT_SUBMITTED_AS } = require("./property-requirement.validation");

// A logged in user sends no choice, so the role on their account is used
async function resolveSubmittedAs(trx, userId, submittedAs) {
  if (submittedAs) return submittedAs;

  const role = await repository.findUserRole(trx, userId);
  return REQUIREMENT_SUBMITTED_AS.includes(role) ? role : null;
}

async function createRequirement(userId, data) {
  return db.transaction(async (trx) => {
    const submittedAs = await resolveSubmittedAs(trx, userId, data.submittedAs);
    const { id, created_at: createdAt } = await repository.createRequirement(trx, userId, { ...data, submittedAs });
    await adminNotifications.notifyRequirementReceived(trx, { userId, city: data.city });

    return { id, createdAt };
  });
}

module.exports = { createRequirement };
