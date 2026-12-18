const express = require("express");
const validate = require("../../../../middlewares/validate.middleware");
const adminAuthMiddleware = require("../../../../middlewares/admin-auth.middleware");
const controller = require("./message-templates.controller");
const { templateBodySchema, previewSchema, channelQuerySchema, templateIdParamsSchema } = require("./message-templates.validation");

const { validateParams, validateQuery } = validate;

const router = express.Router();

router.use(adminAuthMiddleware);

router.get("/", validateQuery(channelQuerySchema), controller.listTemplates);
router.get("/placeholders", validateQuery(channelQuerySchema), controller.getPlaceholders);
router.post("/preview", validate(previewSchema), controller.previewTemplate);
router.post("/", validate(templateBodySchema), controller.createTemplate);
router.patch("/:id", validateParams(templateIdParamsSchema), validate(templateBodySchema), controller.updateTemplate);

module.exports = router;
