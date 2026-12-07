const express = require("express");
const { validateParams } = require("../../../middlewares/validate.middleware");
const authMiddleware = require("../../../middlewares/auth.middleware");
const controller = require("./property-brochure.controller");
const { brochurePropertyParamSchema } = require("./property-brochure.validation");

const router = express.Router();

router.get("/:id/download", authMiddleware, validateParams(brochurePropertyParamSchema), controller.downloadBrochure);

module.exports = router;
