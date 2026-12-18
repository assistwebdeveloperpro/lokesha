const { db } = require("../../../../config/db");
const reviewRepository = require("./property-review.repository");
const readRepository = require("../../../shared/property/repositories/property-read.repository");
const { buildPropertyDetail } = require("../../../shared/property/services/property-read.service");
const { changeStatus } = require("../../../shared/property/services/property-status.service");
const mapper = require("../../../shared/property/mappers/property.mapper");
const { PROPERTY_TYPE_TO_DB } = require("../../../shared/property/constants/property.constants");
const { AppError } = require("../../../shared/property/utils/property.errors");
const notificationRepository = require("../../../user/dashboard/user-notifications/user-notifications.repository");
const notificationTemplates = require("../../../user/dashboard/user-notifications/user-notifications.templates");
const { SYSTEM_TEMPLATE_KEYS } = require("../../../shared/message-templates/constants/message-templates.constants");
const { sendListingEmail } = require("../../../../utils/listing-email");

const DECISION_EMAIL_KEYS = { published: SYSTEM_TEMPLATE_KEYS.LISTING_APPROVED, rejected: SYSTEM_TEMPLATE_KEYS.LISTING_REJECTED };

const toOwner = (row) => ({ name: row.owner_name, email: row.owner_email, mobile: row.owner_mobile });

async function listProperties(query) {
  const filters = {
    ...query,
    propertyType: query.propertyType ? PROPERTY_TYPE_TO_DB[query.propertyType] : undefined,
  };

  const [rows, total] = await Promise.all([reviewRepository.findListings(filters), reviewRepository.countListings(filters)]);
  const images = await readRepository.findImagesByPropertyIds(rows.flatMap((row) => row.member_ids));
  const imagesByProperty = mapper.groupBy(images, "property_id");

  return {
    items: rows.map((row) => ({
      ...mapper.toListItem(row, mapper.collectRowImages(row, imagesByProperty)),
      owner: toOwner(row),
    })),
    page: query.page,
    limit: query.limit,
    total,
  };
}

async function getProperty(propertyId) {
  const property = await reviewRepository.findPropertyWithOwner(propertyId);
  if (!property) {
    throw new AppError("Property not found", 404);
  }

  const detail = await buildPropertyDetail(property, property.owner_role, { includeOwnerContact: true });
  return { ...detail, owner: toOwner(property) };
}

async function decide(admin, propertyId, { to, reason }) {
  const result = await db.transaction(async (trx) => {
    const [property, ...siblings] = await reviewRepository.findGroupForUpdate(trx, propertyId);
    if (!property) {
      throw new AppError("Property not found", 404);
    }

    // Sub types of the post are decided together; untouched siblings (e.g. still published) are skipped
    const members = [property, ...siblings.filter((sibling) => sibling.status === "pending")];
    for (const member of members) {
      await changeStatus(trx, {
        propertyId: member.id,
        from: member.status,
        to,
        actor: { adminId: admin.id },
        reason,
      });
    }

    // Saved in the same transaction, so the owner is told only about a decision that was stored
    const notification = to === "published" ? notificationTemplates.propertyApproved : notificationTemplates.propertyRejected;
    await notificationRepository.insertNotification(
      trx,
      notification({ userId: property.user_id, propertyId, title: property.title, reason })
    );
    return { id: propertyId, status: to };
  });

  // Sent after the commit, one mail for the whole post
  await sendListingEmail(DECISION_EMAIL_KEYS[to], propertyId);
  return result;
}

async function approveProperty(admin, propertyId) {
  const result = await decide(admin, propertyId, { to: "published" });
  return { message: "Property approved", ...result };
}

async function rejectProperty(admin, propertyId, { reason }) {
  const result = await decide(admin, propertyId, { to: "rejected", reason });
  return { message: "Property rejected", ...result };
}

module.exports = { listProperties, getProperty, approveProperty, rejectProperty };
