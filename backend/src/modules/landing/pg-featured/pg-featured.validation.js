const Joi = require("joi");

const DEFAULT_PAGE_SIZE = 30;
const MAX_PAGE_SIZE = 50;

const listQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
  city: Joi.string().trim().max(100),
});

module.exports = { listQuerySchema };
