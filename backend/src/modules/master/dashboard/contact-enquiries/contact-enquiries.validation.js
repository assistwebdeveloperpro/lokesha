const Joi = require("joi");
const { uuidParamSchema } = require("../../../shared/property/validation/property.validation");

const MAX_PAGE_SIZE = 50;
const MAX_SEARCH_LENGTH = 100;
const MIN_SEARCH_LENGTH = 3;

const dateOnly = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/);

const contactEnquiriesListQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(MAX_PAGE_SIZE).default(10),
  search: Joi.string().trim().min(MIN_SEARCH_LENGTH).max(MAX_SEARCH_LENGTH),
  city: Joi.string().trim().min(1).max(MAX_SEARCH_LENGTH),
  dateFrom: dateOnly,
  dateTo: dateOnly,
  enquiryId: Joi.string().uuid(),
});

module.exports = { contactEnquiriesListQuerySchema, uuidParamSchema };
