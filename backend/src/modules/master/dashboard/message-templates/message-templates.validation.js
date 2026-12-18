const Joi = require("joi");
const {
  TEMPLATE_CHANNELS,
  EDITABLE_TEMPLATE_CHANNELS,
  TEMPLATE_PLACEHOLDERS,
  TEMPLATE_LIMITS,
} = require("../../../shared/message-templates/constants/message-templates.constants");
const { findUnknownPlaceholders, normalizeTemplateType } = require("../../../shared/message-templates/utils/message-template.utils");

const TEMPLATE_TYPE_PATTERN = /^[A-Z0-9_]+$/;

const editableChannel = Joi.string()
  .valid(...EDITABLE_TEMPLATE_CHANNELS)
  .required()
  .messages({ "any.only": "This channel is not supported yet", "any.required": "Channel is required" });

const templateType = Joi.string()
  .trim()
  .max(TEMPLATE_LIMITS.templateType)
  .custom(normalizeTemplateType)
  .pattern(TEMPLATE_TYPE_PATTERN)
  .required()
  .messages({
    "string.empty": "Template type is required",
    "any.required": "Template type is required",
    "string.pattern.base": "Template type can only contain letters, numbers and underscores",
  });

const content = Joi.string()
  .trim()
  .max(TEMPLATE_LIMITS.content)
  .required()
  .custom((value, helpers) => {
    const allowed = TEMPLATE_PLACEHOLDERS[helpers.state.ancestors[0].channel] ?? [];
    const unknown = findUnknownPlaceholders(value, allowed);
    return unknown.length ? helpers.error("content.unknownPlaceholder", { tokens: unknown.join(", ") }) : value;
  })
  .messages({
    "string.empty": "Content is required",
    "any.required": "Content is required",
    "content.unknownPlaceholder": "Unknown placeholder: {{#tokens}}",
  });

const templateBodySchema = Joi.object({
  channel: editableChannel,
  templateType,
  name: Joi.string().trim().max(TEMPLATE_LIMITS.name).required().messages({
    "string.empty": "Template name is required",
    "any.required": "Template name is required",
  }),
  description: Joi.string().trim().max(TEMPLATE_LIMITS.description).allow(""),
  regarding: Joi.string().trim().max(TEMPLATE_LIMITS.regarding).allow(""),
  content,
});

const previewSchema = Joi.object({
  channel: editableChannel,
  content: Joi.string().max(TEMPLATE_LIMITS.content).required().messages({ "any.required": "Content is required" }),
});

const channelQuerySchema = Joi.object({
  channel: Joi.string()
    .valid(...Object.values(TEMPLATE_CHANNELS))
    .default(TEMPLATE_CHANNELS.EMAIL),
});

const templateIdParamsSchema = Joi.object({
  id: Joi.string().guid({ version: "uuidv4" }).required(),
});

module.exports = { templateBodySchema, previewSchema, channelQuerySchema, templateIdParamsSchema };
