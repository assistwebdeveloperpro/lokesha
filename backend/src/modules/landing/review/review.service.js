const { db } = require("../../../config/db");
const repository = require("./review.repository");
const { sendReviewThankYouEmail } = require("./review.email");

async function createReview(data) {
  const { id, created_at: createdAt } = await db.transaction((trx) => repository.createReview(trx, data));

  try {
    await sendReviewThankYouEmail({ to: data.email, name: data.name, rating: data.rating });
  } catch (error) {
    console.error("Review thank-you email failed:", error);
  }

  return { id, createdAt };
}

module.exports = { createReview };
