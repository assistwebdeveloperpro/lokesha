const { db } = require("../../../config/db");
const { whereNotExpired } = require("../../shared/subscription/utils/listing-expiry.util");

const GROUP_KEY = "coalesce(p.listing_group_id, p.builder_project_id, p.id)";

// The brochure sits on one member of a listing group, so every published member is searched
async function findPublishedBrochure(propertyId) {
  const query = db("property_media as m")
    .join("properties as p", "p.id", "m.property_id")
    .where("m.category", "brochure")
    .andWhere("p.status", "published")
    .whereNull("p.deleted_at")
    .whereRaw(
      `${GROUP_KEY} = (select coalesce(g.listing_group_id, g.builder_project_id, g.id) from properties g where g.id = ?)`,
      [propertyId]
    );

  return whereNotExpired(query)
    .orderBy("m.sort_order", "asc")
    .orderBy("m.created_at", "asc")
    .first("m.property_id", "m.file_path", "m.original_name");
}

async function insertDownload(row) {
  const [download] = await db("property_brochure_downloads").insert(row).returning(["id", "downloaded_at"]);
  return download;
}

module.exports = { findPublishedBrochure, insertDownload };
