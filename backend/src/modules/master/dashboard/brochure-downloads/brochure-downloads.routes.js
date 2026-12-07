const express = require("express");
const { validateQuery } = require("../../../../middlewares/validate.middleware");
const adminAuthMiddleware = require("../../../../middlewares/admin-auth.middleware");
const controller = require("./brochure-downloads.controller");
const { brochureDownloadsListQuerySchema } = require("./brochure-downloads.validation");

const router = express.Router();

router.use(adminAuthMiddleware);

router.get("/", validateQuery(brochureDownloadsListQuerySchema), controller.listDownloads);

module.exports = router;
