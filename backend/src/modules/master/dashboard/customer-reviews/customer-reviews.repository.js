const { db } = require("../../../../config/db");

async function findReviews({ page, limit }) {
  return db("reviews")
    .orderBy("created_at", "desc")
    .orderBy("id", "desc")
    .limit(limit)
    .offset((page - 1) * limit)
    .select("id", "name", "email", "mobile_number", "rating", "description", "created_at");
}

async function countReviews() {
  const row = await db("reviews").count({ total: "id" }).first();
  return Number(row.total);
}

module.exports = { findReviews, countReviews };
