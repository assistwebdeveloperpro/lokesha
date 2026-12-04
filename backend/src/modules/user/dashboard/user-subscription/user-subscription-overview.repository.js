const { db } = require("../../../../config/db");

const SUBSCRIPTION_COLUMNS = [
  "s.id",
  "s.source",
  "s.status",
  "s.additional_listings",
  "s.duration_months",
  "s.unit_price",
  "s.total_amount",
  "s.starts_at",
  "s.expires_at",
  "s.created_at",
  "p.code as package_code",
  "p.name as package_name",
  "p.display_title as package_title",
];

const paginate = (query, { page, limit }) => query.limit(limit).offset((page - 1) * limit);

const countOf = async (query) => {
  const [{ count }] = await query.count("* as count");
  return Number(count);
};

async function hasAnySubscription(userId) {
  return Boolean(await db("subscriptions").where({ user_id: userId }).first("id"));
}

async function findLatestOrder(userId) {
  return db("subscription_orders").where({ user_id: userId }).orderBy("created_at", "desc").first("id", "order_number", "status", "created_at");
}

const historyQuery = (userId) =>
  db("subscriptions as s").join("subscription_packages as p", "p.id", "s.package_id").where("s.user_id", userId);

async function findSubscriptionHistory(userId, paging) {
  return paginate(historyQuery(userId).orderBy("s.created_at", "desc").orderBy("s.id", "desc"), paging).select(SUBSCRIPTION_COLUMNS);
}

const countSubscriptionHistory = (userId) => countOf(historyQuery(userId));

// The invoice id lets a paid order link straight to its download
async function findOrders(userId, paging) {
  return paginate(
    db("subscription_orders as o")
      .leftJoin("subscription_invoices as i", function joinInvoice() {
        this.on("i.order_id", "o.id").andOn("i.type", db.raw("?", ["invoice"]));
      })
      .where("o.user_id", userId)
      .orderBy("o.created_at", "desc")
      .orderBy("o.id", "desc"),
    paging
  ).select(
    "o.id",
    "o.order_number",
    "o.status",
    "o.additional_listings",
    "o.duration_months",
    "o.unit_price",
    "o.gst_percent",
    "o.subtotal_amount",
    "o.gst_amount",
    "o.total_amount",
    "o.failure_reason",
    "o.paid_at",
    "o.created_at",
    "i.id as invoice_id",
    "i.invoice_number"
  );
}

const countOrders = (userId) => countOf(db("subscription_orders").where({ user_id: userId }));

// Listings that hold a slot, with how many leads were sent to the lister
const leadUsageQuery = (userId) => db("properties as p").where("p.user_id", userId).whereNotNull("p.slot_type");

async function findPropertyLeadUsage(userId, paging) {
  return paginate(leadUsageQuery(userId).orderBy("p.slot_activated_at", "desc").orderBy("p.id", "desc"), paging).select(
    "p.id",
    "p.title",
    "p.project_name",
    "p.listing_number",
    "p.status",
    "p.slot_type",
    "p.lead_limit",
    "p.expires_at",
    db("property_leads")
      .whereRaw("property_leads.property_id = p.id")
      .where("property_leads.distribution_status", "sent")
      .count("*")
      .as("leads_count")
  );
}

const countPropertyLeadUsage = (userId) => countOf(leadUsageQuery(userId));

module.exports = {
  hasAnySubscription,
  findLatestOrder,
  findSubscriptionHistory,
  countSubscriptionHistory,
  findOrders,
  countOrders,
  findPropertyLeadUsage,
  countPropertyLeadUsage,
};
