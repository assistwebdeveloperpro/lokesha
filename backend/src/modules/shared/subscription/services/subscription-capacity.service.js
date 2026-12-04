const subscriptionRepository = require("../repositories/subscription.repository");
const { addDays } = require("../utils/subscription-dates.util");
const {
  PACKAGE_CODES,
  SLOT_TYPES,
  ERROR_CODES,
  DEFAULT_FREE_LISTING_LIMIT,
  DEFAULT_FREE_LEAD_LIMIT,
  DEFAULT_FREE_VALIDITY_DAYS,
} = require("../constants/subscription.constants");
const { AppError } = require("../../property/utils/property.errors");
const { isAdminCaller } = require("../../property/utils/property-actor.util");

const EXEMPT_ROLES = ["lokesha_staff"];
const NO_SLOTS_MESSAGE = "You have no listing slots left. Buy the Standard package to publish more properties.";
const OWNER_NO_SLOTS_MESSAGE = "The owner has no listing slots left, so this property cannot be approved.";
const PAYMENT_REQUIRED = 402;
const CONFLICT = 409;

// Admin and staff never buy a plan, their listings are unlimited in count, leads and time
const isSubscriptionExempt = (caller) => isAdminCaller(caller) || EXEMPT_ROLES.includes(caller.role);

// A listing needs a slot when it never held one or its validity has ended
const propertyNeedsSlot = (state, now = new Date()) =>
  !state.slot_type || Boolean(state.expires_at && new Date(state.expires_at) <= now);

async function findFreeRules(trx) {
  const freePackage = await subscriptionRepository.findPackageByCode(trx, PACKAGE_CODES.FREE);
  return {
    listingLimit: freePackage?.free_listing_limit ?? DEFAULT_FREE_LISTING_LIMIT,
    leadLimit: freePackage?.free_lead_limit ?? DEFAULT_FREE_LEAD_LIMIT,
    validityDays: freePackage?.free_validity_days ?? DEFAULT_FREE_VALIDITY_DAYS,
  };
}

// Locks the subscriptions, so one user's submissions and purchases are handled one at a time
// Read-only pages pass lock: false
async function getCapacitySummary(trx, userId, now = new Date(), { lock = true } = {}) {
  const findSubscriptions = lock
    ? subscriptionRepository.findActiveSubscriptionsForUpdate
    : subscriptionRepository.findActiveSubscriptions;
  const subscriptions = await findSubscriptions(trx, userId, now);
  const free = await findFreeRules(trx);
  const freeUsed = await subscriptionRepository.countFreeSlotsUsed(trx, userId);

  if (subscriptions.length === 0) {
    const reserved = await subscriptionRepository.countPendingWithoutSlot(trx, userId);
    const remaining = Math.max(0, free.listingLimit - freeUsed - reserved);
    return { subscriptions, free, freeUsed, capacity: free.listingLimit, activeListings: free.listingLimit - remaining, remaining };
  }

  const additional = subscriptions.reduce((sum, item) => sum + item.additional_listings, 0);
  const capacity = free.listingLimit + additional;
  const activeListings = await subscriptionRepository.countActiveListings(trx, userId, now);
  return { subscriptions, free, freeUsed, capacity, activeListings, remaining: Math.max(0, capacity - activeListings) };
}

// Runs before a listing enters review
async function assertCanSubmit(trx, caller, required, now = new Date()) {
  if (isSubscriptionExempt(caller) || required <= 0) return;

  const { remaining } = await getCapacitySummary(trx, caller.id, now);
  if (remaining < required) {
    throw new AppError(NO_SLOTS_MESSAGE, PAYMENT_REQUIRED, { code: ERROR_CODES.NO_LISTING_SLOTS, available: remaining, required });
  }
}

const freeCoverage = (free, now) => ({
  slotType: SLOT_TYPES.FREE,
  subscriptionId: null,
  expiresAt: addDays(now, free.validityDays),
  leadLimit: free.leadLimit,
});

const standardCoverage = (subscription, slotType) => ({
  slotType,
  subscriptionId: subscription.id,
  expiresAt: subscription.expires_at,
  leadLimit: null,
});

// A reopened listing keeps its old slot, so only the total can show that the user has no room for it
async function assertWithinCapacity(trx, userId, now) {
  const summary = await getCapacitySummary(trx, userId, now);
  if (summary.subscriptions.length === 0) return;

  if (summary.activeListings > summary.capacity) {
    throw new AppError(OWNER_NO_SLOTS_MESSAGE, CONFLICT, { code: ERROR_CODES.NO_LISTING_SLOTS });
  }
}

// Gives a listing its slot, expiry and lead entitlement when it is approved
async function activateListingSlot(trx, propertyId, now = new Date()) {
  const state = await subscriptionRepository.findPropertySlotState(trx, propertyId);
  if (!state?.user_id || EXEMPT_ROLES.includes(state.owner_role)) return null;
  if (!propertyNeedsSlot(state, now)) {
    await assertWithinCapacity(trx, state.user_id, now);
    return null;
  }

  const summary = await getCapacitySummary(trx, state.user_id, now);
  const [subscription] = summary.subscriptions;
  const hasFreeSlot = !state.slot_type && summary.freeUsed < summary.free.listingLimit;

  let coverage;
  if (subscription) {
    coverage = standardCoverage(subscription, state.slot_type ?? (hasFreeSlot ? SLOT_TYPES.FREE : SLOT_TYPES.STANDARD));
  } else if (hasFreeSlot) {
    coverage = freeCoverage(summary.free, now);
  } else {
    throw new AppError(OWNER_NO_SLOTS_MESSAGE, CONFLICT, { code: ERROR_CODES.NO_LISTING_SLOTS });
  }

  await subscriptionRepository.markPropertySlotted(trx, propertyId, coverage);

  // Counted after the update, so a reopened listing and a pending one are both included
  if (subscription && (await subscriptionRepository.countActiveListings(trx, state.user_id, now)) > summary.capacity) {
    throw new AppError(OWNER_NO_SLOTS_MESSAGE, CONFLICT, { code: ERROR_CODES.NO_LISTING_SLOTS });
  }
  return { slotType: coverage.slotType, subscriptionId: coverage.subscriptionId };
}

// After a confirmed purchase: one shared expiry, live listings get unlimited leads
async function applyPurchasedSubscription(trx, subscription, now = new Date()) {
  await subscriptionRepository.setActiveSubscriptionsExpiry(trx, subscription.user_id, subscription.expires_at, now);
  return subscriptionRepository.applySubscriptionToProperties(trx, subscription.user_id, {
    subscriptionId: subscription.id,
    expiresAt: subscription.expires_at,
    now,
  });
}

module.exports = {
  isSubscriptionExempt,
  propertyNeedsSlot,
  getCapacitySummary,
  assertCanSubmit,
  activateListingSlot,
  applyPurchasedSubscription,
};
