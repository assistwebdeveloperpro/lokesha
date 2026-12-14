const repository = require("./contact-enquiries.repository");
const { AppError } = require("../../../shared/property/utils/property.errors");

const toContactEnquiry = (row) => ({
  id: row.id,
  fullName: row.full_name,
  mobileNumber: row.mobile_number,
  email: row.email,
  city: row.city,
  message: row.message,
  createdAt: row.created_at,
});

// A requested enquiry moves the list to the page holding it; unknown ones keep the requested page
async function resolvePage({ enquiryId, ...filters }) {
  if (!enquiryId) return filters.page;

  const enquiriesBefore = await repository.countContactEnquiriesBefore(filters, enquiryId);
  return enquiriesBefore === null ? filters.page : Math.floor(enquiriesBefore / filters.limit) + 1;
}

async function listContactEnquiries(query) {
  const page = await resolvePage(query);
  const filters = { ...query, page };
  const [rows, total] = await Promise.all([
    repository.findContactEnquiries(filters),
    repository.countContactEnquiries(filters),
  ]);

  return { items: rows.map(toContactEnquiry), page, limit: query.limit, total };
}

async function deleteContactEnquiry(id) {
  const deleted = await repository.softDeleteContactEnquiry(id);
  if (!deleted) {
    throw new AppError("Enquiry not found", 404);
  }

  return { id: deleted.id };
}

module.exports = { listContactEnquiries, deleteContactEnquiry };
