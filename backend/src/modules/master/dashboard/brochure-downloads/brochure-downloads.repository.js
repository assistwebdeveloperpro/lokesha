const { db } = require("../../../../config/db");

function baseQuery() {
  return db("property_brochure_downloads as d")
    .join("users as u", "u.id", "d.user_id")
    .join("properties as p", "p.id", "d.property_id")
    .leftJoin("builder_projects as bp", "bp.id", "p.builder_project_id");
}

async function findDownloads({ page, limit }) {
  return baseQuery()
    .orderBy("d.downloaded_at", "desc")
    .orderBy("d.id", "desc")
    .limit(limit)
    .offset((page - 1) * limit)
    .select(
      "d.id",
      "d.downloaded_at",
      "u.name as user_name",
      "u.email as user_email",
      "u.mobile_number as user_mobile",
      "p.id as property_id",
      "p.listing_number",
      "p.title as property_title",
      "p.listed_by",
      "p.property_type",
      "p.listing_type",
      "p.locality",
      "p.city",
      "p.price",
      "p.area_sqft",
      "bp.project_name as project_name"
    );
}

async function countDownloads() {
  const row = await baseQuery().count({ total: "d.id" }).first();
  return Number(row.total);
}

module.exports = { findDownloads, countDownloads };
