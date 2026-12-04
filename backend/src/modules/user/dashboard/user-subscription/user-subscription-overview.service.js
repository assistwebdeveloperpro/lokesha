const repository = require("./user-subscription-overview.repository");
const { db } = require("../../../../config/db");
const { getCapacitySummary } = require("../../../shared/subscription/services/subscription-capacity.service");
const { daysRemaining } = require("../../../shared/subscription/utils/subscription-dates.util");
const { ORDER_STATUSES, PAYMENT_NOTICE_HOURS } = require("../../../shared/subscription/constants/subscription.constants");

const HOUR_MS = 60 * 60 * 1000;
const NOTICE_STATUSES = [ORDER_STATUSES.PENDING, ORDER_STATUSES.FAILED];

// free: never bought, active: at least one running subscription, ended: bought before, none running now
const STATES = { FREE: "free", ACTIVE: "active", ENDED: "ended" };

const pageOf = (items, total, { page, limit }) => ({ items, page, limit, total });

function toSubscription(row, now) {
  const expiresAt = new Date(row.expires_at);

  return {
    id: row.id,
    packageCode: row.package_code,
    packageName: row.package_name,
    packageTitle: row.package_title || row.package_name,
    source: row.source,
    status: row.status,
    additionalListings: row.additional_listings,
    durationMonths: row.duration_months,
    unitPrice: row.unit_price,
    totalAmount: row.total_amount,
    startsAt: row.starts_at,
    expiresAt: row.expires_at,
    daysLeft: daysRemaining(expiresAt, now),
  };
}

function toOrder(row) {
  return {
    id: row.id,
    orderNumber: row.order_number,
    status: row.status,
    additionalListings: row.additional_listings,
    durationMonths: row.duration_months,
    unitPrice: row.unit_price,
    gstPercent: Number(row.gst_percent),
    subtotalAmount: row.subtotal_amount,
    gstAmount: row.gst_amount,
    totalAmount: row.total_amount,
    failureReason: row.failure_reason,
    paidAt: row.paid_at,
    createdAt: row.created_at,
    invoice: row.invoice_id ? { id: row.invoice_id, number: row.invoice_number } : null,
  };
}

function toPropertyUsage(row) {
  const leadsReceived = Number(row.leads_count);
  const leadLimit = row.lead_limit;

  return {
    id: row.id,
    title: row.project_name || row.title,
    listingNumber: Number(row.listing_number),
    status: row.status,
    slotType: row.slot_type,
    leadLimit,
    leadsReceived,
    isLimitReached: leadLimit !== null && leadsReceived >= leadLimit,
    expiresAt: row.expires_at,
  };
}

// A payment still being confirmed, or one that failed, is shown until a newer order replaces it
function toNotice(order, now) {
  const isRecent = order && now.getTime() - new Date(order.created_at).getTime() < PAYMENT_NOTICE_HOURS * HOUR_MS;
  if (!isRecent || !NOTICE_STATUSES.includes(order.status)) return null;

  return { type: order.status, orderId: order.id, orderNumber: order.order_number, createdAt: order.created_at };
}

const resolveState = (hasActive, hasHistory) => {
  if (hasActive) return STATES.ACTIVE;
  return hasHistory ? STATES.ENDED : STATES.FREE;
};

function toCapacity(summary) {
  return {
    freeListingLimit: summary.free.listingLimit,
    freeListingsUsed: summary.freeUsed,
    freeLeadLimit: summary.free.leadLimit,
    freeValidityDays: summary.free.validityDays,
    additionalListings: summary.subscriptions.reduce((sum, item) => sum + item.additional_listings, 0),
    totalListingLimit: summary.capacity,
    activeListings: summary.activeListings,
    remainingListings: summary.remaining,
  };
}

// What Post Property shows: listing slots left after listings already waiting for review
async function getCapacity(userId, now = new Date()) {
  return toCapacity(await getCapacitySummary(db, userId, now, { lock: false }));
}

async function getOverview(userId, now = new Date()) {
  const [summary, hasHistory, latestOrder] = await Promise.all([
    getCapacitySummary(db, userId, now, { lock: false }),
    repository.hasAnySubscription(userId),
    repository.findLatestOrder(userId),
  ]);

  const [current] = summary.subscriptions;
  return {
    summary: {
      state: resolveState(summary.subscriptions.length > 0, hasHistory),
      ...toCapacity(summary),
      // All active subscriptions share one expiry after a purchase
      expiresAt: current?.expires_at ?? null,
      daysLeft: current ? daysRemaining(new Date(current.expires_at), now) : null,
    },
    notice: toNotice(latestOrder, now),
  };
}

async function listHistory(userId, paging, now = new Date()) {
  const [rows, total] = await Promise.all([repository.findSubscriptionHistory(userId, paging), repository.countSubscriptionHistory(userId)]);
  return pageOf(rows.map((row) => toSubscription(row, now)), total, paging);
}

async function listPayments(userId, paging) {
  const [rows, total] = await Promise.all([repository.findOrders(userId, paging), repository.countOrders(userId)]);
  return pageOf(rows.map(toOrder), total, paging);
}

async function listPropertyUsage(userId, paging) {
  const [rows, total] = await Promise.all([repository.findPropertyLeadUsage(userId, paging), repository.countPropertyLeadUsage(userId)]);
  return pageOf(rows.map(toPropertyUsage), total, paging);
}

module.exports = { getCapacity, getOverview, listHistory, listPayments, listPropertyUsage };
