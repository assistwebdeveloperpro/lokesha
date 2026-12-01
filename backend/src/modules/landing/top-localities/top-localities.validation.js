const Joi = require("joi");
const { CATEGORY_TO_DB } = require("../property-search/property-search.constants");
const { LISTING_TYPES } = require("../../shared/property/constants/property.constants");

const MAX_LIMIT = 200;

const listQuerySchema = Joi.object({
  listingType: Joi.string().valid(...LISTING_TYPES).default("sale"),
  category: Joi.string().valid(...Object.keys(CATEGORY_TO_DB)).default("residential"),
  subType: Joi.string().trim().lowercase().max(60),
  city: Joi.string().trim().max(100),
  limit: Joi.number().integer().min(1).max(MAX_LIMIT),
});

module.exports = { listQuerySchema };
