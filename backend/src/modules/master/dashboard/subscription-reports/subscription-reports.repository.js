const { db } = require("../../../../config/db");

const { DEFAULT_FREE_LISTING_LIMIT } = require("../../../shared/subscription/constants/subscription.constants");

const ORDERS_TABLE = "subscription_orders";

function inRange(query, column, { from, to }) {
  if (from) query.where(column, ">=", from);
  if (to) query.where(column, "<", to);
  return query;
}

const countAs = (alias) => db.raw(`count(*)::int as ${alias}`);
const sumAs = (column, alias) => db.raw(`coalesce(sum(${column}), 0)::bigint as ${alias}`);

async function findPaidTotals(range) {
  return inRange(db(ORDERS_TABLE).where({ status: "paid" }), "paid_at", range).first(
    countAs("orders"),
    sumAs("subtotal_amount", "subtotal_amount"),
    sumAs("gst_amount", "gst_amount"),
    sumAs("total_amount", "total_amount")
  );
}

async function findRefundedTotals(range) {
  return inRange(db(ORDERS_TABLE).where({ status: "refunded" }), "paid_at", range).first(countAs("orders"), sumAs("total_amount", "total_amount"));
}

async function countOrdersByStatus(status, range) {
  const row = await inRange(db(ORDERS_TABLE).where({ status }), "created_at", range).first(countAs("orders"));
  return row.orders;
}

async function countActiveStandardUsers(now) {
  const row = await db("subscriptions as s")
    .where({ "s.status": "active" })
    .andWhere("s.expires_at", ">", now)
    .first(db.raw("count(distinct s.user_id)::int as users"));
  return row.users;
}

// Users who published every Free listing they are allowed
async function countFreeLimitReachedUsers(freeListingLimit) {
  const fullUsers = db("properties").where({ slot_type: "free" }).groupBy("user_id").havingRaw("count(*) >= ?", [freeListingLimit]).select("user_id");

  const row = await db("users").whereIn("id", fullUsers).first(db.raw("count(*)::int as users"));
  return row.users;
}

async function findFreeListingLimit() {
  const freePackage = await db("subscription_packages").where({ code: "free" }).first("free_listing_limit");
  return freePackage?.free_listing_limit ?? DEFAULT_FREE_LISTING_LIMIT;
}

module.exports = {
  findPaidTotals,
  findRefundedTotals,
  countOrdersByStatus,
  countActiveStandardUsers,
  countFreeLimitReachedUsers,
  findFreeListingLimit,
};
