const Joi = require("joi");

const brochurePropertyParamSchema = Joi.object({
  id: Joi.string().uuid().required(),
});

module.exports = { brochurePropertyParamSchema };
