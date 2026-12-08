const service = require("./property-requirements.service");

async function listRequirements(req, res) {
  try {
    return res.status(200).json(await service.listRequirements(req.validatedQuery));
  } catch (error) {
    console.error("Property requirements module error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}

module.exports = { listRequirements };
