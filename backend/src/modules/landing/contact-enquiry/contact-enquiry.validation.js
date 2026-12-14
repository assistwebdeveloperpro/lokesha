const Joi = require("joi");

const NAME_MAX_LENGTH = 150;
const EMAIL_MAX_LENGTH = 150;
const CITY_MAX_LENGTH = 100;
const MESSAGE_MAX_LENGTH = 1000;

// Optional fields arrive as empty strings from the form, so they are stored as null
const optionalText = (max) => Joi.string().trim().max(max).empty("").default(null);

const createContactEnquirySchema = Joi.object({
  fullName: Joi.string().trim().min(1).max(NAME_MAX_LENGTH).required().messages({
    "string.empty": "Please enter your full name",
  }),
  mobileNumber: Joi.string()
    .trim()
    .pattern(/^\d{10}$/)
    .required()
    .messages({ "string.pattern.base": "Mobile number must be 10 digits" }),
  email: optionalText(EMAIL_MAX_LENGTH).email().lowercase().messages({
    "string.email": "Please enter a valid email address",
  }),
  city: optionalText(CITY_MAX_LENGTH),
  message: Joi.string().trim().min(1).max(MESSAGE_MAX_LENGTH).required().messages({
    "string.empty": "Please tell us how we can help",
  }),
});

module.exports = { createContactEnquirySchema };
