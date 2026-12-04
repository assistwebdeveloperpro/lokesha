const service = require("./plot-land-recently-added.service");

async function listPlotLandRecentlyAdded(req, res) {
  try {
    return res.status(200).json(await service.listPlotLandRecentlyAdded(req.validatedQuery));
  } catch (error) {
    console.error("Plot and land recently added module error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

module.exports = { listPlotLandRecentlyAdded };
