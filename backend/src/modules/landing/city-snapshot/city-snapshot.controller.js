const service = require("./city-snapshot.service");

async function getCitySnapshot(req, res) {
  try {
    return res.status(200).json(await service.getCitySnapshot(req.validatedQuery));
  } catch (error) {
    console.error("City snapshot module error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

module.exports = { getCitySnapshot };
