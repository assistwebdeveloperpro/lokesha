const crypto = require("crypto");
const repository = require("./user-subscription.repository");
const { razorpayService } = require("../../../shared/subscription/services/razorpay.service");
const { confirmPayment } = require("../../../shared/subscription/services/subscription-payment.service");
const { isSubscriptionExempt } = require("../../../shared/subscription/services/subscription-capacity.service");
const { calculatePrice, toGatewayAmount } = require("../../../shared/subscription/utils/subscription-pricing.util");
const { addMonths, formatIstDate } = require("../../../shared/subscription/utils/subscription-dates.util");
const { ORDER_STATUSES, ERROR_CODES } = require("../../../shared/subscription/constants/subscription.constants");
const { AppError } = require("../../../shared/property/utils/property.errors");

const BAD_REQUEST = 400;
const FORBIDDEN = 403;
const NOT_FOUND = 404;
const CONFLICT = 409;
const PAYMENT_CAPTURED = "captured";
const MIN_CHARGE = 1;
const GATEWAY_ERROR_REASON = "Could not create the payment order";

const plural = (count, singular, pluralForm) => `${count} ${count === 1 ? singular : pluralForm}`;

function toUserPackage(row) {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    displayTitle: row.display_title,
    description: row.description ?? "",
    benefits: row.benefits,
    basePrice: row.base_price,
    gstPercent: Number(row.gst_percent),
    minAdditionalListings: row.min_additional_listings,
    maxAdditionalListings: row.max_additional_listings,
    minDurationMonths: row.min_duration_months,
    maxDurationMonths: row.max_duration_months,
    freeListingLimit: row.free_listing_limit,
    freeLeadLimit: row.free_lead_limit,
    freeValidityDays: row.free_validity_days,
  };
}

function toOrderSummary(order) {
  return {
    id: order.id,
    orderNumber: order.order_number,
    status: order.status,
    additionalListings: order.additional_listings,
    durationMonths: order.duration_months,
    subtotalAmount: order.subtotal_amount,
    gstAmount: order.gst_amount,
    totalAmount: order.total_amount,
    paidAt: order.paid_at,
  };
}

const invalidChoice = (code, field, message) =>
  new AppError(message, BAD_REQUEST, { code, errors: [message], fields: { [field]: message } });

// The admin sets the allowed ranges on the package
function assertChoiceAllowed(pkg, { additionalListings, durationMonths }) {
  if (additionalListings < pkg.min_additional_listings || additionalListings > pkg.max_additional_listings) {
    throw invalidChoice(
      ERROR_CODES.INVALID_QUANTITY,
      "additionalListings",
      `Choose between ${pkg.min_additional_listings} and ${pkg.max_additional_listings} additional listings`
    );
  }
  if (durationMonths < pkg.min_duration_months || durationMonths > pkg.max_duration_months) {
    throw invalidChoice(
      ERROR_CODES.INVALID_DURATION,
      "durationMonths",
      `Choose between ${pkg.min_duration_months} and ${pkg.max_duration_months} months`
    );
  }
}

async function loadPurchasablePackage() {
  const pkg = await repository.findPurchasablePackage();
  if (!pkg) {
    throw new AppError("This package is not available for purchase right now.", CONFLICT, { code: ERROR_CODES.PACKAGE_INACTIVE });
  }
  return pkg;
}

// The price always comes from the stored package, never from the client
function buildQuote(pkg, { additionalListings, durationMonths }, now = new Date()) {
  assertChoiceAllowed(pkg, { additionalListings, durationMonths });

  const price = calculatePrice({
    additionalListings,
    durationMonths,
    basePrice: pkg.base_price,
    gstPercent: Number(pkg.gst_percent),
  });
  if (price.totalAmount < MIN_CHARGE) {
    throw new AppError("This package cannot be purchased online right now.", CONFLICT, { code: ERROR_CODES.PACKAGE_INACTIVE });
  }

  return {
    packageId: pkg.id,
    additionalListings,
    durationMonths,
    unitPrice: pkg.base_price,
    gstPercent: Number(pkg.gst_percent),
    ...price,
    startsAt: now,
    expiresAt: addMonths(now, durationMonths),
    benefits: [
      `${plural(additionalListings, "Additional Property Listing", "Additional Property Listings")}`,
      "Unlimited Leads",
      `${plural(durationMonths, "Month", "Months")} Validity`,
    ],
  };
}

// e.g. ORD-20261120-7F3A91BC
function generateOrderNumber(now = new Date()) {
  return `ORD-${formatIstDate(now).replaceAll("-", "")}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
}

// Opens the gateway order for a saved order
async function startCheckout({ order, user, totalAmount, description }) {
  let gatewayOrder;
  try {
    gatewayOrder = await razorpayService.createOrder({
      amount: toGatewayAmount(totalAmount),
      receipt: order.order_number,
      notes: { orderId: order.id, userId: user.id },
    });
  } catch (error) {
    await repository.updateOrder(order.id, { status: ORDER_STATUSES.FAILED, failure_reason: GATEWAY_ERROR_REASON });
    throw error;
  }

  await repository.updateOrder(order.id, { razorpay_order_id: gatewayOrder.id, status: ORDER_STATUSES.PENDING });

  return {
    order: { ...toOrderSummary(order), status: ORDER_STATUSES.PENDING },
    checkout: {
      keyId: razorpayService.getKeyId(),
      razorpayOrderId: gatewayOrder.id,
      amount: toGatewayAmount(totalAmount),
      currency: razorpayService.CURRENCY,
      name: "Lokesha",
      description,
      prefill: { name: user.name, email: user.email, contact: user.mobile_number },
    },
  };
}

async function listPackages() {
  return { items: (await repository.findActivePackages()).map(toUserPackage) };
}

async function getQuote(input) {
  return buildQuote(await loadPurchasablePackage(), input);
}

async function createOrder(userId, { additionalListings, durationMonths, gstin }) {
  const now = new Date();

  const user = await repository.findCheckoutUser(userId);
  if (!user) throw new AppError("User not found", NOT_FOUND);
  if (isSubscriptionExempt(user)) {
    throw new AppError("Your account has unlimited listings and does not need a subscription.", FORBIDDEN);
  }

  const pkg = await loadPurchasablePackage();
  const quote = buildQuote(pkg, { additionalListings, durationMonths }, now);

  // Saved first with the package terms of this moment, so later admin edits never change this order
  const order = await repository.insertOrder({
    order_number: generateOrderNumber(now),
    user_id: userId,
    package_id: pkg.id,
    additional_listings: additionalListings,
    duration_months: durationMonths,
    unit_price: quote.unitPrice,
    subtotal_amount: quote.subtotalAmount,
    gst_percent: quote.gstPercent,
    gst_amount: quote.gstAmount,
    total_amount: quote.totalAmount,
    status: ORDER_STATUSES.CREATED,
    user_gstin: gstin || null,
    snapshot: JSON.stringify({ package: toUserPackage(pkg), quote }),
  });

  const checkout = await startCheckout({
    order,
    user,
    totalAmount: quote.totalAmount,
    description: `Standard package: ${quote.benefits[0]}, ${quote.benefits[2]}`,
  });

  return { ...checkout, quote };
}

// A fast path for the browser return; the webhook stays the source of truth, so anything unsure answers "pending"
async function verifyPayment(userId, orderId, { razorpay_payment_id: paymentId, razorpay_signature: signature }) {
  const order = await repository.findOrderForUser(userId, orderId);
  if (!order) throw new AppError("Order not found", NOT_FOUND, { code: ERROR_CODES.ORDER_NOT_FOUND });
  if (order.status === ORDER_STATUSES.PAID) return { status: ORDER_STATUSES.PAID, order: toOrderSummary(order) };
  if (!order.razorpay_order_id) throw new AppError("This order has no payment to verify.", CONFLICT);

  if (!razorpayService.verifyPaymentSignature({ orderId: order.razorpay_order_id, paymentId, signature })) {
    throw new AppError("We could not verify this payment.", BAD_REQUEST, { code: ERROR_CODES.PAYMENT_SIGNATURE_INVALID });
  }

  const payment = await razorpayService.fetchPayment(paymentId);
  if (payment.status !== PAYMENT_CAPTURED) {
    return { status: ORDER_STATUSES.PENDING, order: toOrderSummary(order) };
  }

  const { order: confirmed } = await confirmPayment({ orderId: order.id, payment });
  return { status: ORDER_STATUSES.PAID, order: toOrderSummary(confirmed) };
}

module.exports = {
  listPackages,
  getQuote,
  createOrder,
  verifyPayment,
  buildQuote,
  generateOrderNumber,
  startCheckout,
  toUserPackage,
};
