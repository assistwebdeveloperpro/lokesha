const service = require("./pg-featured.service");

async function listPgFeatured(req, res) {
  try {
    return res.status(200).json(await service.listPgFeatured(req.validatedQuery));
  } catch (error) {
    console.error("PG featured module error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

module.exports = { listPgFeatured };
