const { db } = require("../../../../config/db");

function escapeIlikePattern(value) {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

const SEARCH_COLUMNS = ["full_name", "email", "mobile_number", "message", "city"];

function applyFilters(query, { search, city, dateFrom, dateTo }) {
  query.whereNull("deleted_at");
  if (city) query.where("city", "ilike", `%${escapeIlikePattern(city)}%`);
  if (dateFrom) query.where("created_at", ">=", dateFrom);
  if (dateTo) query.whereRaw("created_at < (?::date + interval '1 day')", [dateTo]);
  if (search) {
    const pattern = `%${escapeIlikePattern(search)}%`;
    query.where((builder) => SEARCH_COLUMNS.forEach((column) => builder.orWhere(column, "ilike", pattern)));
  }

  return query;
}

async function findContactEnquiries(filters) {
  const { page, limit } = filters;

  return applyFilters(db("contact_enquiries"), filters)
    .orderBy("created_at", "desc")
    .orderBy("id", "desc")
    .limit(limit)
    .offset((page - 1) * limit)
    .select("id", "full_name", "mobile_number", "email", "city", "message", "created_at");
}

async function countContactEnquiries(filters) {
  const row = await applyFilters(db("contact_enquiries"), filters).count({ total: "id" }).first();
  return Number(row.total);
}

// Enquiries ahead of this one in the list order; null when it is missing, deleted or filtered out
async function countContactEnquiriesBefore(filters, enquiryId) {
  const ranked = applyFilters(db("contact_enquiries"), filters)
    .select("id", db.raw("row_number() over (order by created_at desc, id desc) as position"))
    .as("ranked");

  const row = await db.from(ranked).where("ranked.id", enquiryId).first("ranked.position");
  return row ? Number(row.position) - 1 : null;
}

// Already deleted rows are not matched, so a repeated delete returns nothing
async function softDeleteContactEnquiry(id) {
  const [row] = await db("contact_enquiries")
    .where({ id })
    .whereNull("deleted_at")
    .update({ deleted_at: db.fn.now(), updated_at: db.fn.now() })
    .returning("id");

  return row;
}

module.exports = {
  findContactEnquiries,
  countContactEnquiries,
  countContactEnquiriesBefore,
  softDeleteContactEnquiry,
};
