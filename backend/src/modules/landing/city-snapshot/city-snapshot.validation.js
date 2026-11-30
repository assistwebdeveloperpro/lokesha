const Joi = require("joi");

const querySchema = Joi.object({
  city: Joi.string().trim().max(100),
});

module.exports = { querySchema };
