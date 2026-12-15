const service = require("./review.service");

async function createReview(req, res) {
  try {
    const review = await service.createReview(req.body);
    return res.status(201).json({ message: "Thank you for sharing your feedback!", review });
  } catch (error) {
    console.error("Review module error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}

module.exports = { createReview };
