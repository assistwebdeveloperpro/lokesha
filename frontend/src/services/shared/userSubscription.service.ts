import { apiFetch, apiFetchBlob } from "../apiClient";

// Money is in whole rupees; checkout.amount alone is in paise for Razorpay
export type PurchasablePackage = {
  id: string;
  code: "free" | "standard";
  name: string;
  displayTitle: string;
  description: string;
  benefits: string[];
  basePrice: number;
  gstPercent: number;
  minAdditionalListings: number;
  maxAdditionalListings: number;
  minDurationMonths: number;
  maxDurationMonths: number;
  freeListingLimit: number | null;
  freeLeadLimit: number | null;
  freeValidityDays: number | null;
};

export type SubscriptionQuote = {
  packageId: string;
  additionalListings: number;
  durationMonths: number;
  unitPrice: number;
  gstPercent: number;
  subtotalAmount: number;
  gstAmount: number;
  totalAmount: number;
  startsAt: string;
  expiresAt: string;
  benefits: string[];
};

export type OrderSummary = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  additionalListings: number;
  durationMonths: number;
  subtotalAmount: number;
  gstAmount: number;
  totalAmount: number;
  paidAt: string | null;
};

export type OrderStatus = "created" | "pending" | "paid" | "failed" | "cancelled" | "refunded";

export type CheckoutDetails = {
  keyId: string;
  razorpayOrderId: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill: { name: string; email: string | null; contact: string };
};

export type CreatedOrder = { order: OrderSummary; quote: SubscriptionQuote; checkout: CheckoutDetails };

export type VerifyPaymentResult = { status: "paid" | "pending"; order: OrderSummary };

// free: never bought, active: a subscription is running, ended: bought before and none is running now
export type SubscriptionState = "free" | "active" | "ended";

export type UserSubscription = {
  id: string;
  packageCode: "free" | "standard";
  packageName: string;
  packageTitle: string;
  source: "purchase" | "admin_grant";
  status: "active" | "expired" | "cancelled" | "refunded";
  additionalListings: number;
  durationMonths: number;
  unitPrice: number;
  totalAmount: number;
  startsAt: string;
  expiresAt: string;
  daysLeft: number;
};

export type PaymentNotice = { type: "pending" | "failed"; orderId: string; orderNumber: string; createdAt: string };

export type ListingCapacity = {
  freeListingLimit: number;
  freeListingsUsed: number;
  freeLeadLimit: number;
  freeValidityDays: number;
  additionalListings: number;
  totalListingLimit: number;
  activeListings: number;
  remainingListings: number;
};

export type SubscriptionOverview = {
  summary: ListingCapacity & {
    state: SubscriptionState;
    expiresAt: string | null;
    daysLeft: number | null;
  };
  notice: PaymentNotice | null;
};

export type PaymentRecord = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  additionalListings: number;
  durationMonths: number;
  unitPrice: number;
  gstPercent: number;
  subtotalAmount: number;
  gstAmount: number;
  totalAmount: number;
  failureReason: string | null;
  paidAt: string | null;
  createdAt: string;
  invoice: { id: string; number: string } | null;
};

export type PropertyLeadUsage = {
  id: string;
  title: string;
  listingNumber: number;
  status: string;
  slotType: "free" | "standard";
  leadLimit: number | null;
  leadsReceived: number;
  isLimitReached: boolean;
  expiresAt: string | null;
};

export type PagedResponse<TItem> = { items: TItem[]; page: number; limit: number; total: number };

export type PagingQuery = { page: number; limit: number };

export const SUBSCRIPTION_ERROR_CODES = {
  NO_LISTING_SLOTS: "SUBSCRIPTION_NO_LISTING_SLOTS",
  LEAD_LIMIT_REACHED: "PROPERTY_LEAD_LIMIT_REACHED",
  PROPERTY_EXPIRED: "PROPERTY_EXPIRED",
} as const;

export type PurchaseChoice = { additionalListings: number; durationMonths: number };

const BASE_PATH = "/user/subscription";

const authHeaders = (token: string) => ({ Authorization: `Bearer ${token}` });

const pagedPath = (path: string, { page, limit }: PagingQuery) =>
  `${BASE_PATH}/${path}?${new URLSearchParams({ page: String(page), limit: String(limit) }).toString()}`;

const get = <TResponse>(path: string, token: string) =>
  apiFetch<TResponse>(path, { method: "GET", headers: authHeaders(token) });

const post = <TResponse>(path: string, body: unknown, token: string) =>
  apiFetch<TResponse>(path, { method: "POST", body, headers: authHeaders(token) });

export const fetchPackages = (token: string) => get<{ items: PurchasablePackage[] }>(`${BASE_PATH}/packages`, token);

export const fetchSubscriptionOverview = (token: string) => get<SubscriptionOverview>(`${BASE_PATH}/me`, token);

export const fetchListingCapacity = (token: string) => get<ListingCapacity>(`${BASE_PATH}/capacity`, token);

export const fetchSubscriptionHistory = (query: PagingQuery, token: string) =>
  get<PagedResponse<UserSubscription>>(pagedPath("history", query), token);

export const fetchPayments = (query: PagingQuery, token: string) =>
  get<PagedResponse<PaymentRecord>>(pagedPath("payments", query), token);

export const fetchPropertyLeadUsage = (query: PagingQuery, token: string) =>
  get<PagedResponse<PropertyLeadUsage>>(pagedPath("usage/properties", query), token);

export const requestQuote = (input: PurchaseChoice, token: string) =>
  post<SubscriptionQuote>(`${BASE_PATH}/quote`, input, token);

export const createSubscriptionOrder = (input: PurchaseChoice & { gstin?: string }, token: string) =>
  post<CreatedOrder>(`${BASE_PATH}/orders`, input, token);

export const verifySubscriptionPayment = (
  orderId: string,
  payment: { razorpay_payment_id: string; razorpay_signature: string },
  token: string,
) => post<VerifyPaymentResult>(`${BASE_PATH}/orders/${orderId}/verify`, payment, token);

export const downloadInvoicePdf = (invoiceId: string, token: string) =>
  apiFetchBlob(`${BASE_PATH}/invoices/${invoiceId}/download`, token);
