const Joi = require("joi");

const MAX_PAGE_SIZE = 5000;

const localitiesQuerySchema = Joi.object({
  city: Joi.string().trim().max(100),
});

const cityQuerySchema = Joi.object({
  city: Joi.string().trim().max(100).required(),
});

const MAX_CITY_PROPERTIES_PAGE_SIZE = 500;

const cityPropertiesQuerySchema = Joi.object({
  city: Joi.string().trim().max(100).required(),
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(MAX_CITY_PROPERTIES_PAGE_SIZE).default(200),
});

const listingsQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(MAX_PAGE_SIZE).default(MAX_PAGE_SIZE),
});

module.exports = {
  localitiesQuerySchema,
  cityQuerySchema,
  cityPropertiesQuerySchema,
  listingsQuerySchema,
  MAX_PAGE_SIZE,
  MAX_CITY_PROPERTIES_PAGE_SIZE,
};
