const Joi = require("joi");
const { CATEGORY_DB_TYPES } = require("../property-search/property-search.constants");
const { LISTING_TYPES } = require("../../shared/property/constants/property.constants");

const MAX_LIMIT = 200;
const MAX_FOODS = 10;

const listQuerySchema = Joi.object({
  listingType: Joi.string().valid(...LISTING_TYPES).default("sale"),
  category: Joi.string().valid(...Object.keys(CATEGORY_DB_TYPES)).default("residential"),
  subType: Joi.string().trim().lowercase().max(60),
  // PG only filters, foods arrive as a comma separated list
  gender: Joi.string().trim().lowercase().valid("male", "female", "both"),
  foods: Joi.string()
    .empty("")
    .custom((value) => [...new Set(value.split(",").map((item) => item.trim().toLowerCase()).filter(Boolean))].slice(0, MAX_FOODS)),
  city: Joi.string().trim().max(100),
  limit: Joi.number().integer().min(1).max(MAX_LIMIT),
});

module.exports = { listQuerySchema };
