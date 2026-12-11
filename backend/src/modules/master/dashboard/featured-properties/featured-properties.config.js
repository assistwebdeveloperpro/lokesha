const { PRICE_MIN_SQL, PRICE_MAX_SQL } = require("../../../landing/property-search/property-search.filters");
const { LISTED_BY_FILTERS, PG_LISTED_BY } = require("./featured-properties.constants");
const { pgSearchQuerySchema, plotLandSearchQuerySchema } = require("./featured-properties.validation");

// Each key is a stored featured_properties.property_type, adding a type is one entry here
const FEATURED_TYPES = {
  pg: {
    propertyTypes: ["pg"],
    eligibleListedBy: PG_LISTED_BY,
    sectionName: "Featured PG",
    eligibleLabel: "published PG properties",
    nameColumn: "pg.pg_name",
    nameField: "pgName",
    withDetailsSource: false,
    searchQuerySchema: pgSearchQuerySchema,
    joinTypeTables: (query) => query.leftJoin("pg_properties as pg", "pg.property_id", "p.id"),
    applyTypeFilters: (query, { priceMin, priceMax }) => {
      if (priceMin !== undefined) query.whereRaw(`${PRICE_MAX_SQL} >= ?`, [priceMin]);
      if (priceMax !== undefined) query.whereRaw(`${PRICE_MIN_SQL} <= ?`, [priceMax]);
    },
  },
  plot_land: {
    propertyTypes: ["plot", "land"],
    sectionName: "Featured Plots/Lands",
    eligibleLabel: "published plots and lands",
    nameColumn: "p.title",
    nameField: "title",
    withDetailsSource: true,
    searchQuerySchema: plotLandSearchQuerySchema,
    joinTypeTables: (query) => query,
    applyTypeFilters: (query, { listedBy }) => {
      if (listedBy) query.whereIn("p.listed_by", LISTED_BY_FILTERS[listedBy]);
    },
  },
};

module.exports = { FEATURED_TYPES };
