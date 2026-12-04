const { pgListQuerySchema, plotLandListQuerySchema } = require("./featured-properties.validation");

// Each key is a stored featured_properties.property_type, adding a type is one entry here
const FEATURED_TYPES = {
  pg: {
    propertyTypes: ["pg"],
    listQuerySchema: pgListQuerySchema,
    errorLabel: "PG featured",
  },
  plot_land: {
    propertyTypes: ["plot", "land"],
    listQuerySchema: plotLandListQuerySchema,
    errorLabel: "Plot and land featured",
  },
};

module.exports = { FEATURED_TYPES };
