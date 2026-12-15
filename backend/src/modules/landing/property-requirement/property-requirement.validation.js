const Joi = require("joi");
const {
  LISTING_TYPES,
  PROPERTY_TYPES,
  CONSTRUCTION_STATUS,
} = require("../../shared/property/constants/property.constants");

const MAX_LOCALITIES = 20;
const MAX_SUB_TYPES = 20;
const REQUIREMENT_MAX_LENGTH = 1000;
const MAX_BUDGET = 100000000000;
const MAX_AREA = 10000000;
const MAX_BEDROOMS = 10;
// Who is submitting the requirement
const REQUIREMENT_SUBMITTED_AS = ["buyer_owner_tenant", "agent", "builder"];

const textItem = Joi.string().trim().min(1).max(100);

const rangeBound = (max) => Joi.number().integer().min(0).max(max).allow(null);

// A range bound must not be below its lower bound
const rangeMax = (minKey, max) =>
  rangeBound(max)
    .when(minKey, { is: Joi.number().required(), then: Joi.number().min(Joi.ref(minKey)) })
    .messages({ "number.min": "Max must not be less than min" });

const createRequirementSchema = Joi.object({
  listingType: Joi.string().valid(...LISTING_TYPES).required(),
  propertyType: Joi.string().valid(...PROPERTY_TYPES).required(),
  city: textItem.required(),
  localities: Joi.array().items(textItem).min(1).max(MAX_LOCALITIES).unique().required().messages({
    "array.min": "Select at least one locality",
  }),
  subTypes: Joi.array().items(Joi.string().trim().lowercase().max(40)).max(MAX_SUB_TYPES).unique().default([]),
  budgetMin: rangeBound(MAX_BUDGET).default(null),
  budgetMax: rangeMax("budgetMin", MAX_BUDGET).default(null),
  constructionStatus: Joi.string().valid(...CONSTRUCTION_STATUS).allow(null).default(null),
  areaMin: rangeBound(MAX_AREA).default(null),
  areaMax: rangeMax("areaMin", MAX_AREA).default(null),
  bedrooms: Joi.number().integer().min(1).max(MAX_BEDROOMS).allow(null).default(null),
  submittedAs: Joi.string().valid(...REQUIREMENT_SUBMITTED_AS).allow(null).default(null),
  whatsappUpdates: Joi.boolean().default(false),
  requirement: Joi.string().trim().min(1).max(REQUIREMENT_MAX_LENGTH).required().messages({
    "string.empty": "Describe your requirement",
  }),
});

module.exports = { createRequirementSchema, REQUIREMENT_SUBMITTED_AS };
