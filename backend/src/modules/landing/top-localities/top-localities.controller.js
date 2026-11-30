const service = require("./top-localities.service");

async function listTopLocalities(req, res) {
  try {
    return res.status(200).json(await service.listTopLocalities(req.validatedQuery));
  } catch (error) {
    console.error("Top localities module error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

module.exports = { listTopLocalities };
