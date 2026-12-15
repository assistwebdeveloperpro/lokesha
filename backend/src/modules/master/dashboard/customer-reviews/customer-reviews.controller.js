const service = require("./customer-reviews.service");

async function listReviews(req, res) {
  try {
    return res.status(200).json(await service.listReviews(req.validatedQuery));
  } catch (error) {
    console.error("Customer reviews module error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}

module.exports = { listReviews };
