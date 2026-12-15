const repository = require("./customer-reviews.repository");

const toReview = (row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  mobileNumber: row.mobile_number,
  rating: row.rating,
  description: row.description,
  createdAt: row.created_at,
});

async function listReviews(query) {
  const [rows, total] = await Promise.all([repository.findReviews(query), repository.countReviews()]);

  return { items: rows.map(toReview), page: query.page, limit: query.limit, total };
}

module.exports = { listReviews };
