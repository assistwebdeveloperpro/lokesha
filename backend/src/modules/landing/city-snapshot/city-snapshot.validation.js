const Joi = require("joi");

const querySchema = Joi.object({
  city: Joi.string().trim().max(100),
  category: Joi.string().valid("residential", "commercial").default("residential"),
});

module.exports = { querySchema };
