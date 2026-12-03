const service = require("./pg-recently-added.service");

async function listPgRecentlyAdded(req, res) {
  try {
    return res.status(200).json(await service.listPgRecentlyAdded(req.validatedQuery));
  } catch (error) {
    console.error("PG recently added module error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

module.exports = { listPgRecentlyAdded };
