const Joi = require("joi");

const NAME_MAX_LENGTH = 150;
const EMAIL_MAX_LENGTH = 150;
const DESCRIPTION_MAX_LENGTH = 1000;

const createReviewSchema = Joi.object({
  rating: Joi.number().integer().min(1).max(5).default(5).messages({
    "number.base": "Please select a rating",
    "number.min": "Please select a rating between 1 and 5",
    "number.max": "Please select a rating between 1 and 5",
  }),
  name: Joi.string().trim().min(1).max(NAME_MAX_LENGTH).required().messages({
    "string.empty": "Please enter your name",
    "any.required": "Please enter your name",
  }),
  mobileNumber: Joi.string()
    .trim()
    .pattern(/^\d{10}$/)
    .required()
    .messages({ "string.pattern.base": "Mobile number must be 10 digits", "any.required": "Please enter your mobile number" }),
  email: Joi.string().trim().lowercase().email().max(EMAIL_MAX_LENGTH).required().messages({
    "string.empty": "Please enter your email address",
    "string.email": "Please enter a valid email address",
    "any.required": "Please enter your email address",
  }),
  description: Joi.string().trim().max(DESCRIPTION_MAX_LENGTH).empty("").default(null),
});

module.exports = { createReviewSchema };
