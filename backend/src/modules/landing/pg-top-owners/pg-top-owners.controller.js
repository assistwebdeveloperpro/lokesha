const service = require("./pg-top-owners.service");

async function listPgTopOwners(req, res) {
  try {
    return res.status(200).json(await service.listPgTopOwners(req.validatedQuery));
  } catch (error) {
    console.error("PG top owners module error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

module.exports = { listPgTopOwners };
