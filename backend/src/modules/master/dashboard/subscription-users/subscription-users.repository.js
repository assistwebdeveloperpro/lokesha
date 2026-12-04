const { db } = require("../../../../config/db");
const { toContainsPattern } = require("../../../shared/subscription/utils/search.util");

const STAFF_ROLE = "lokesha_staff";

// A user is on Standard while any subscription is active and not past its expiry
const subscriptionTotals = () =>
  db("subscriptions as s")
    .groupBy("s.user_id")
    .select(
      "s.user_id",
      db.raw("coalesce(sum(s.additional_listings) filter (where s.status = 'active' and s.expires_at > now()), 0)::int as additional_listings"),
      db.raw("min(s.starts_at) as first_start"),
      db.raw("max(s.expires_at) filter (where s.status = 'active' and s.expires_at > now()) as active_expires_at"),
      db.raw("bool_or(s.status = 'active' and s.expires_at > now()) as has_active"),
      db.raw("array_agg(distinct s.status) as statuses")
    );

const paidTotals = () =>
  db("subscription_orders").where({ status: "paid" }).groupBy("user_id").select("user_id", db.raw("sum(total_amount)::bigint as amount_paid"));

const latestOrders = () =>
  db("subscription_orders").distinctOn("user_id").orderBy([{ column: "user_id" }, { column: "created_at", order: "desc" }]).select("user_id", "status");

// Every normal user is listed, one without a subscription is on the Free package
function listQuery({ search, package: packageCode, status }) {
  const query = db("users as u")
    .leftJoin(subscriptionTotals().as("t"), "t.user_id", "u.id")
    .leftJoin(paidTotals().as("pt"), "pt.user_id", "u.id")
    .leftJoin(latestOrders().as("lo"), "lo.user_id", "u.id")
    .whereNot("u.role", STAFF_ROLE);

  if (packageCode === "standard") query.where("t.has_active", true);
  else if (packageCode === "free") query.where((builder) => builder.whereNull("t.has_active").orWhere("t.has_active", false));

  if (status === "active") query.where("t.has_active", true);
  else if (status) query.whereRaw("? = any(t.statuses)", [status]);

  if (search) {
    const pattern = toContainsPattern(search);
    query.where((builder) => builder.where("u.name", "ilike", pattern).orWhere("u.mobile_number", "ilike", pattern));
  }

  return query;
}

async function findUsers(filters) {
  const { page, limit } = filters;

  return listQuery(filters)
    .orderByRaw("t.first_start desc nulls last")
    .orderBy("u.id", "asc")
    .limit(limit)
    .offset((page - 1) * limit)
    .select(
      "u.id",
      "u.name",
      "u.mobile_number",
      "u.email",
      db.raw("coalesce(t.additional_listings, 0) as additional_listings"),
      "t.first_start",
      "t.active_expires_at",
      db.raw("coalesce(t.has_active, false) as has_active"),
      "pt.amount_paid",
      "lo.status as payment_status"
    );
}

async function countUsers(filters) {
  const [{ count }] = await listQuery(filters).count("u.id as count");
  return Number(count);
}

async function findUser(id) {
  return db("users").where({ id }).first("id", "name", "email", "mobile_number", "role", "created_at");
}

module.exports = { buildUsersQuery: listQuery, findUsers, countUsers, findUser };
