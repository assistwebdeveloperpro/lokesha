const repository = require("./subscription-actions.repository");
const subscriptionRepository = require("../../../shared/subscription/repositories/subscription.repository");
const orderRepository = require("../../../shared/subscription/repositories/subscription-order.repository");
const notificationRepository = require("../../../user/dashboard/user-notifications/user-notifications.repository");
const { listingsGranted, subscriptionExtended, refundIssued } = require("../../../user/dashboard/user-notifications/user-notifications.templates");
const { razorpayService } = require("../../../shared/subscription/services/razorpay.service");
const { createCreditNoteForOrder } = require("../../../shared/subscription/services/invoice.service");
const { applyPurchasedSubscription } = require("../../../shared/subscription/services/subscription-capacity.service");
const { addMonths } = require("../../../shared/subscription/utils/subscription-dates.util");
const { toGatewayAmount } = require("../../../shared/subscription/utils/subscription-pricing.util");
const {
  PACKAGE_CODES,
  SUBSCRIPTION_SOURCES,
  SUBSCRIPTION_STATUSES,
  ORDER_STATUSES,
  ADMIN_ACTION_TYPES,
} = require("../../../shared/subscription/constants/subscription.constants");
const { AppError } = require("../../../shared/property/utils/property.errors");

const NOT_FOUND = 404;
const CONFLICT = 409;
const STAFF_ROLE = "lokesha_staff";

// A grant is a free subscription with its own expiry, so it follows the same rules as a purchase
async function grantSubscription(admin, { userId, additionalListings, durationMonths, reason }, now = new Date()) {
  return repository.runInTransaction(async (trx) => {
    const user = await repository.findUser(trx, userId);
    if (!user) throw new AppError("User not found", NOT_FOUND);
    if (user.role === STAFF_ROLE) throw new AppError("Lokesha staff have unlimited listings, so they need no subscription.", CONFLICT);

    const standardPackage = await subscriptionRepository.findPackageByCode(trx, PACKAGE_CODES.STANDARD);
    if (!standardPackage) throw new AppError("The Standard package is not set up.", CONFLICT);

    const expiresAt = addMonths(now, durationMonths);
    const subscription = await subscriptionRepository.insertSubscription(trx, {
      user_id: userId,
      package_id: standardPackage.id,
      source: SUBSCRIPTION_SOURCES.ADMIN_GRANT,
      additional_listings: additionalListings,
      duration_months: durationMonths,
      unit_price: 0,
      total_amount: 0,
      starts_at: now,
      expires_at: expiresAt,
      status: SUBSCRIPTION_STATUSES.ACTIVE,
    });
    const upgradedListings = await applyPurchasedSubscription(trx, subscription, now);

    await repository.insertAction(trx, {
      adminId: admin.id,
      userId,
      subscriptionId: subscription.id,
      type: ADMIN_ACTION_TYPES.GRANT,
      reason,
      details: { additionalListings, durationMonths, expiresAt },
    });
    await notificationRepository.insertNotification(trx, listingsGranted({ userId, additionalListings, expiresAt }));

    return { subscriptionId: subscription.id, additionalListings, expiresAt, upgradedListings };
  });
}

async function extendSubscription(admin, { subscriptionId, months, reason }, now = new Date()) {
  const owner = await repository.findSubscription(subscriptionId);
  if (!owner) throw new AppError("Subscription not found", NOT_FOUND);

  return repository.runInTransaction(async (trx) => {
    // Listings first, then the subscription: the order an approval locks them in
    await repository.lockUserProperties(trx, owner.user_id);
    const subscription = await repository.findSubscriptionForUpdate(trx, subscriptionId);

    const isRunning = subscription.status === SUBSCRIPTION_STATUSES.ACTIVE && new Date(subscription.expires_at) > now;
    if (!isRunning) {
      throw new AppError("Only a running subscription can be extended. Grant a new subscription instead.", CONFLICT);
    }

    const previousExpiresAt = new Date(subscription.expires_at);
    const expiresAt = addMonths(previousExpiresAt, months);
    // Every subscription and live listing of the user keeps sharing one expiry
    await subscriptionRepository.setActiveSubscriptionsExpiry(trx, subscription.user_id, expiresAt, now);
    await repository.extendListingsExpiry(trx, subscription.user_id, expiresAt, now);
    await repository.insertAction(trx, {
      adminId: admin.id,
      userId: subscription.user_id,
      subscriptionId,
      type: ADMIN_ACTION_TYPES.EXTEND,
      reason,
      details: { months, previousExpiresAt, expiresAt },
    });
    await notificationRepository.insertNotification(trx, subscriptionExtended({ userId: subscription.user_id, expiresAt }));

    return { subscriptionId, previousExpiresAt, expiresAt };
  });
}

// The gateway is asked first and only if the payment is not already refunded, so a retry after a failure is safe
async function refundAtGateway(order, reason) {
  const payment = await razorpayService.fetchPayment(order.razorpay_payment_id);
  const isRefunded = payment.status === "refunded" || (payment.amount_refunded ?? 0) >= payment.amount;
  if (isRefunded) return;

  await razorpayService.refundPayment(order.razorpay_payment_id, {
    amount: toGatewayAmount(order.total_amount),
    notes: { orderNumber: order.order_number, reason },
  });
}

function assertRefundable(order) {
  if (order.status === ORDER_STATUSES.REFUNDED) throw new AppError("This order is already refunded.", CONFLICT);
  if (order.status !== ORDER_STATUSES.PAID || !order.razorpay_payment_id) {
    throw new AppError("Only a paid order can be refunded.", CONFLICT);
  }
}

// The listing slots of the order are removed; its live listings stay until the admin closes them
async function refundOrder(admin, { orderId, reason }, now = new Date()) {
  const order = await repository.findOrder(orderId);
  if (!order) throw new AppError("Order not found", NOT_FOUND);
  assertRefundable(order);

  await refundAtGateway(order, reason);

  return repository.runInTransaction(async (trx) => {
    const locked = await orderRepository.findOrderByIdForUpdate(trx, orderId);
    // A parallel refund that finished while this one waited leaves nothing to do
    if (locked.status === ORDER_STATUSES.REFUNDED) return { orderId, status: ORDER_STATUSES.REFUNDED, coveredListings: 0, creditNote: null };
    assertRefundable(locked);

    const refunded = await orderRepository.updateOrder(trx, orderId, { status: ORDER_STATUSES.REFUNDED, refunded_at: now });

    let coveredListings = 0;
    const subscription = await repository.findSubscriptionByOrderForUpdate(trx, orderId);
    if (subscription) {
      coveredListings = await repository.countCoveredListings(trx, subscription.id);
      await repository.markSubscriptionRefunded(trx, subscription.id);
    }

    const creditNote = await createCreditNoteForOrder(trx, { order: refunded, issuedAt: now });
    await repository.insertAction(trx, {
      adminId: admin.id,
      userId: refunded.user_id,
      subscriptionId: subscription?.id,
      orderId,
      type: ADMIN_ACTION_TYPES.REFUND,
      reason,
      details: {
        amount: refunded.total_amount,
        razorpayPaymentId: refunded.razorpay_payment_id,
        coveredListings,
        creditNoteNumber: creditNote?.invoice_number ?? null,
      },
    });
    await notificationRepository.insertNotification(trx, refundIssued({ userId: refunded.user_id, orderNumber: refunded.order_number }));

    return {
      orderId,
      status: ORDER_STATUSES.REFUNDED,
      coveredListings,
      creditNote: creditNote ? { id: creditNote.id, number: creditNote.invoice_number } : null,
    };
  });
}

const toAction = (row) => ({
  id: row.id,
  type: row.type,
  reason: row.reason,
  details: row.details,
  subscriptionId: row.subscription_id,
  orderId: row.order_id,
  admin: row.admin_id ? { id: row.admin_id, name: row.admin_name } : null,
  createdAt: row.created_at,
});

async function listActions(userId, { page, limit }) {
  const [rows, total] = await Promise.all([repository.findActions(userId, { page, limit }), repository.countActions(userId)]);
  return { items: rows.map(toAction), page, limit, total };
}

module.exports = { grantSubscription, extendSubscription, refundOrder, listActions };
