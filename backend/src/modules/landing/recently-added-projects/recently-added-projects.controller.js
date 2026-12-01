const service = require("./recently-added-projects.service");

async function listRecentlyAddedProjects(req, res) {
  try {
    return res.status(200).json(await service.listRecentlyAddedProjects(req.validatedQuery));
  } catch (error) {
    console.error("Recently added projects module error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

module.exports = { listRecentlyAddedProjects };
