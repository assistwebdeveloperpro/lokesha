const Joi = require("joi");
const { LISTING_TYPES } = require("../../shared/property/constants/property.constants");

const DEFAULT_PAGE_SIZE = 30;
const MAX_PAGE_SIZE = 50;

const listQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
  listingType: Joi.string().valid(...LISTING_TYPES),
  // Sent by the shared landing hook, the section itself is always commercial
  category: Joi.string().valid("commercial"),
  city: Joi.string().trim().max(100),
});

module.exports = { listQuerySchema };
