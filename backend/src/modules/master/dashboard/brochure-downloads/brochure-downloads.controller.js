const service = require("./brochure-downloads.service");

async function listDownloads(req, res) {
  try {
    return res.status(200).json(await service.listDownloads(req.validatedQuery));
  } catch (error) {
    console.error("Brochure downloads module error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}

module.exports = { listDownloads };
