const PACKAGES_TABLE = "subscription_packages";
const SUBSCRIPTIONS_TABLE = "subscriptions";
const PROPERTIES_TABLE = "properties";

// trx is the caller's transaction, so a change exists only if its cause was saved
async function findActivePackageByCode(trx, code) {
  return trx(PACKAGES_TABLE).where({ code, status: "active" }).first();
}

async function findPackageByCode(trx, code) {
  return trx(PACKAGES_TABLE).where({ code }).first();
}

async function insertSubscription(trx, row) {
  const [subscription] = await trx(SUBSCRIPTIONS_TABLE).insert(row).returning("*");
  return subscription;
}

// Locks the rows, so two publishes or purchases of one user never read stale slots
async function findActiveSubscriptionsForUpdate(trx, userId, now) {
  return trx(SUBSCRIPTIONS_TABLE)
    .where({ user_id: userId, status: "active" })
    .andWhere("expires_at", ">", now)
    .orderBy("created_at", "desc")
    .forUpdate();
}

// Same rows without the lock, for read-only pages
async function findActiveSubscriptions(trx, userId, now) {
  return trx(SUBSCRIPTIONS_TABLE)
    .where({ user_id: userId, status: "active" })
    .andWhere("expires_at", ">", now)
    .orderBy("created_at", "desc");
}

// A new purchase moves every active subscription of the user to one shared expiry
async function setActiveSubscriptionsExpiry(trx, userId, expiresAt, now) {
  await trx(SUBSCRIPTIONS_TABLE)
    .where({ user_id: userId, status: "active" })
    .andWhere("expires_at", ">", now)
    .update({
      expires_at: expiresAt,
      expiry_reminder_7d_sent_at: null,
      expiry_reminder_1d_sent_at: null,
      updated_at: trx.fn.now(),
    });
}

async function findPropertySlotState(trx, propertyId) {
  return trx(`${PROPERTIES_TABLE} as p`)
    .leftJoin("users as u", "u.id", "p.user_id")
    .where({ "p.id": propertyId })
    .first("p.id", "p.user_id", "p.status", "p.slot_type", "p.expires_at", "u.role as owner_role");
}

// Free listings are lifetime, so every property that ever held a Free slot counts
async function countFreeSlotsUsed(trx, userId) {
  const [{ count }] = await trx(PROPERTIES_TABLE).where({ user_id: userId, slot_type: "free" }).count("id as count");
  return Number(count);
}

// Pending listings hold or reserve a slot; published ones hold it until they expire
async function countActiveListings(trx, userId, now) {
  const [{ count }] = await trx(PROPERTIES_TABLE)
    .where({ user_id: userId })
    .andWhere((builder) =>
      builder
        .where({ status: "pending" })
        .orWhere((published) =>
          published
            .where({ status: "published" })
            .whereNotNull("slot_type")
            .andWhere((live) => live.whereNull("expires_at").orWhere("expires_at", ">", now)),
        ),
    )
    .count("id as count");
  return Number(count);
}

// Without a subscription only brand-new listings can still take a Free slot
async function countPendingWithoutSlot(trx, userId) {
  const [{ count }] = await trx(PROPERTIES_TABLE)
    .where({ user_id: userId, status: "pending" })
    .whereNull("slot_type")
    .count("id as count");
  return Number(count);
}

async function markPropertySlotted(trx, propertyId, data) {
  await trx(PROPERTIES_TABLE)
    .where({ id: propertyId })
    .update({
      slot_type: data.slotType,
      subscription_id: data.subscriptionId,
      expires_at: data.expiresAt,
      lead_limit: data.leadLimit,
      slot_activated_at: trx.raw("coalesce(slot_activated_at, now())"),
    });
}

// Live listings of the user get unlimited leads and the new shared expiry
async function applySubscriptionToProperties(trx, userId, data) {
  return trx(PROPERTIES_TABLE)
    .where({ user_id: userId })
    .whereNotNull("slot_type")
    .whereIn("status", ["published", "pending"])
    .andWhere((builder) => builder.whereNull("expires_at").orWhere("expires_at", ">", data.now))
    .update({ subscription_id: data.subscriptionId, lead_limit: null, expires_at: data.expiresAt });
}

// Lead entitlement is a property column, kept apart from its status and subscription
async function findLeadEntitlementForUpdate(trx, propertyId) {
  const property = await trx(PROPERTIES_TABLE).where({ id: propertyId }).forNoKeyUpdate().first("lead_limit", "expires_at");
  return { leadLimit: property?.lead_limit ?? null, expiresAt: property?.expires_at ?? null };
}

// 1-based place of the lead among all leads of its property, oldest first
async function findPropertyLeadPosition(trx, propertyId, leadId) {
  const [{ count }] = await trx("property_leads as sl")
    .join("property_leads as l", "l.property_id", "sl.property_id")
    .where({ "l.id": leadId, "sl.property_id": propertyId })
    .whereRaw("(sl.created_at, sl.id) <= (l.created_at, l.id)")
    .count("sl.id as count");
  return Number(count);
}

module.exports = {
  findPackageByCode,
  findActivePackageByCode,
  insertSubscription,
  findActiveSubscriptionsForUpdate,
  findActiveSubscriptions,
  setActiveSubscriptionsExpiry,
  findPropertySlotState,
  countFreeSlotsUsed,
  countActiveListings,
  countPendingWithoutSlot,
  markPropertySlotted,
  applySubscriptionToProperties,
  findLeadEntitlementForUpdate,
  findPropertyLeadPosition,
};
