const repository = require("./message-templates.repository");
const { TEMPLATE_PLACEHOLDERS, PLACEHOLDER_SAMPLE_VALUES } = require("../../../shared/message-templates/constants/message-templates.constants");
const { buildTemplateCode, renderTemplate, renderTemplateHtml } = require("../../../shared/message-templates/utils/message-template.utils");
const { formatOtpCode, wrapEmailHtml } = require("../../../shared/message-templates/utils/email-layout");
const { AppError } = require("../../../shared/property/utils/property.errors");

const UNIQUE_VIOLATION = "23505";
const DUPLICATE_TYPE_MESSAGE = "Template type already exists";

function toTemplate(row) {
  return {
    id: row.id,
    channel: row.channel,
    templateType: row.template_type,
    name: row.name,
    description: row.description,
    regarding: row.regarding,
    content: row.content,
    code: buildTemplateCode(row.channel, row.sequence, row.template_type),
    updatedAt: row.updated_at,
  };
}

function toColumns({ templateType, name, description, regarding, content }) {
  return {
    template_type: templateType,
    name,
    description: description || null,
    regarding: regarding || null,
    content,
  };
}

// A unique violation here can only come from the channel and type pair
function rethrowDuplicate(error) {
  if (error.code === UNIQUE_VIOLATION) throw new AppError(DUPLICATE_TYPE_MESSAGE, 409);
  throw error;
}

async function listTemplates(channel) {
  return (await repository.findByChannel(channel)).map(toTemplate);
}

function getPlaceholders(channel) {
  return { channel, placeholders: TEMPLATE_PLACEHOLDERS[channel] ?? [] };
}

async function createTemplate(adminId, input) {
  try {
    return toTemplate(await repository.createWithNextSequence(input.channel, toColumns(input), adminId));
  } catch (error) {
    return rethrowDuplicate(error);
  }
}

async function updateTemplate(adminId, id, input) {
  const existing = await repository.findById(id);
  if (!existing) throw new AppError("Template not found", 404);
  if (existing.channel !== input.channel) throw new AppError("Template channel cannot be changed", 400);

  try {
    return toTemplate(await repository.updateById(id, toColumns(input), adminId));
  } catch (error) {
    return rethrowDuplicate(error);
  }
}

// Same layout and renderer as the real email, filled with sample values
function previewTemplate({ content }) {
  return {
    preview: renderTemplate(content),
    html: wrapEmailHtml(renderTemplateHtml(content, PLACEHOLDER_SAMPLE_VALUES, { otp: formatOtpCode })),
  };
}

module.exports = { listTemplates, getPlaceholders, createTemplate, updateTemplate, previewTemplate };
