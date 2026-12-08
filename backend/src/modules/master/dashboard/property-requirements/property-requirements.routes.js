const express = require("express");
const { validateQuery } = require("../../../../middlewares/validate.middleware");
const adminAuthMiddleware = require("../../../../middlewares/admin-auth.middleware");
const controller = require("./property-requirements.controller");
const { propertyRequirementsListQuerySchema } = require("./property-requirements.validation");

const router = express.Router();

router.use(adminAuthMiddleware);

router.get("/", validateQuery(propertyRequirementsListQuerySchema), controller.listRequirements);

module.exports = router;
