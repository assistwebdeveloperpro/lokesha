const service = require("./message-templates.service");

function handleError(res, error) {
  if (error.statusCode) {
    return res.status(error.statusCode).json({ message: error.message, ...error.details });
  }

  console.error("Message templates error:", error);
  return res.status(500).json({ message: "Something went wrong. Please try again." });
}

const respond = (action, successStatus = 200) => async (req, res) => {
  try {
    return res.status(successStatus).json(await action(req));
  } catch (error) {
    return handleError(res, error);
  }
};

const listTemplates = respond(async (req) => ({ templates: await service.listTemplates(req.validatedQuery.channel) }));
const getPlaceholders = respond((req) => service.getPlaceholders(req.validatedQuery.channel));
const createTemplate = respond(
  async (req) => ({
    message: "Template created.",
    template: await service.createTemplate(req.admin.id, req.body),
  }),
  201,
);
const updateTemplate = respond(async (req) => ({
  message: "Template updated.",
  template: await service.updateTemplate(req.admin.id, req.params.id, req.body),
}));
const previewTemplate = respond((req) => service.previewTemplate(req.body));

module.exports = { listTemplates, getPlaceholders, createTemplate, updateTemplate, previewTemplate };
