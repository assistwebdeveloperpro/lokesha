const service = require("./featured-properties.service");
const { FEATURED_TYPES } = require("./featured-properties.config");

function createController(featuredType) {
  const { errorLabel } = FEATURED_TYPES[featuredType];

  async function listFeatured(req, res) {
    try {
      return res.status(200).json(await service.listFeatured(featuredType, req.validatedQuery));
    } catch (error) {
      console.error(`${errorLabel} module error:`, error);
      return res.status(500).json({ message: "Something went wrong" });
    }
  }

  return { listFeatured };
}

module.exports = { createController };
