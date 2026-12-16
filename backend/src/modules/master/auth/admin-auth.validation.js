const Joi = require("joi");

const email = Joi.string()
  .trim()
  .lowercase()
  .email({ tlds: { allow: false } })
  .max(255)
  .required()
  .messages({
    "string.email": "email must be a valid email address",
  });

const adminLoginSchema = Joi.object({
  email,
});

const adminVerifyOtpSchema = Joi.object({
  email,
  otp: Joi.string()
    .pattern(/^[0-9]{4}$/)
    .required()
    .messages({
      "string.pattern.base": "otp must be exactly 4 digits",
    }),
});

module.exports = { adminLoginSchema, adminVerifyOtpSchema };
