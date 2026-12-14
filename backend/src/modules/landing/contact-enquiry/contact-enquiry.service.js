const { db } = require("../../../config/db");
const repository = require("./contact-enquiry.repository");
const adminNotifications = require("../../master/dashboard/admin-notifications/admin-notifications.service");

async function createContactEnquiry(data) {
  return db.transaction(async (trx) => {
    const { id, created_at: createdAt } = await repository.createContactEnquiry(trx, data);
    await adminNotifications.notifyContactEnquiryReceived(trx, { enquiryId: id, fullName: data.fullName });

    return { id, createdAt };
  });
}

module.exports = { createContactEnquiry };
