const Joi = require("joi");
const { LISTING_TYPES, PROPERTY_TYPES, CONSTRUCTION_STATUS } = require("../../../shared/property/constants/property.constants");

const MAX_PAGE_SIZE = 50;
const MAX_SEARCH_LENGTH = 100;
const MIN_SEARCH_LENGTH = 3;

const filterText = Joi.string().trim().min(1).max(MAX_SEARCH_LENGTH);
const dateOnly = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/);

const propertyRequirementsListQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(MAX_PAGE_SIZE).default(10),
  search: Joi.string().trim().min(MIN_SEARCH_LENGTH).max(MAX_SEARCH_LENGTH),
  listingType: Joi.string().valid(...LISTING_TYPES),
  propertyType: Joi.string().valid(...PROPERTY_TYPES),
  subType: Joi.string().trim().lowercase().max(40),
  constructionStatus: Joi.string().valid(...CONSTRUCTION_STATUS),
  city: filterText,
  locality: filterText,
  dateFrom: dateOnly,
  dateTo: dateOnly,
});

module.exports = { propertyRequirementsListQuerySchema };
