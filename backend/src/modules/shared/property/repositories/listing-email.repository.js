const { db } = require("../../../../config/db");

// Sub types of one post share a group, so the post is notified once
const GROUP_KEY = "coalesce(p.listing_group_id::text, p.builder_project_id::text, p.id::text)";

async function findListingForEmail(propertyId) {
  return db("properties as p")
    .leftJoin("users as u", "u.id", "p.user_id")
    .leftJoin("admins as a", "a.id", "p.admin_id")
    .leftJoin("builder_projects as bp", "bp.id", "p.builder_project_id")
    .where({ "p.id": propertyId })
    .first(
      "p.id",
      "p.title",
      db.raw("coalesce(bp.project_name, p.project_name) as project_name"),
      "p.listing_number",
      "p.listed_by",
      "u.name as user_name",
      "u.email as user_email",
      "a.name as admin_name",
      "a.email as admin_email"
    );
}

async function findLastRejectionReason(propertyId) {
  const row = await db("property_status_history")
    .where({ property_id: propertyId, to_status: "rejected" })
    .orderBy("created_at", "desc")
    .first("reason");
  return row?.reason ?? null;
}

async function findPublishedMemberIds(builderProjectIds) {
  return db("properties")
    .whereIn("builder_project_id", builderProjectIds)
    .where({ status: "published" })
    .orderBy("listing_number", "asc")
    .pluck("id");
}

// One row per post, the oldest sub type stands for the group
async function findDraftsPendingDetails(cutoff, limit) {
  return db("properties as p")
    .distinctOn(db.raw(GROUP_KEY))
    .where({ "p.status": "draft" })
    .whereNull("p.details_pending_notified_at")
    .andWhere("p.created_at", "<=", cutoff)
    .orderByRaw(`${GROUP_KEY}, p.listing_number asc`)
    .limit(limit)
    .select("p.id", "p.listing_group_id", "p.builder_project_id");
}

async function markDetailsPendingNotified({ id, listing_group_id: groupId, builder_project_id: projectId }) {
  const scope = groupId ? { listing_group_id: groupId } : projectId ? { builder_project_id: projectId } : { id };
  await db("properties").where(scope).whereNull("details_pending_notified_at").update({ details_pending_notified_at: db.fn.now() });
}

module.exports = {
  findListingForEmail,
  findLastRejectionReason,
  findPublishedMemberIds,
  findDraftsPendingDetails,
  markDetailsPendingNotified,
};
