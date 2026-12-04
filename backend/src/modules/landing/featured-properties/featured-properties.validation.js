const Joi = require("joi");
const { LISTING_TYPES } = require("../../shared/property/constants/property.constants");

const DEFAULT_PAGE_SIZE = 30;
const MAX_PAGE_SIZE = 50;

const baseQuery = {
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
  city: Joi.string().trim().max(100),
};

const pgListQuerySchema = Joi.object(baseQuery);

const plotLandListQuerySchema = Joi.object({
  ...baseQuery,
  listingType: Joi.string().valid(...LISTING_TYPES),
});

module.exports = { pgListQuerySchema, plotLandListQuerySchema };
