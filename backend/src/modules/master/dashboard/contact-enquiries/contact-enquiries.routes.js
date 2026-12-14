const express = require("express");
const { validateParams, validateQuery } = require("../../../../middlewares/validate.middleware");
const adminAuthMiddleware = require("../../../../middlewares/admin-auth.middleware");
const controller = require("./contact-enquiries.controller");
const { contactEnquiriesListQuerySchema, uuidParamSchema } = require("./contact-enquiries.validation");

const router = express.Router();

router.use(adminAuthMiddleware);

router.get("/", validateQuery(contactEnquiriesListQuerySchema), controller.listContactEnquiries);
router.delete("/:id", validateParams(uuidParamSchema), controller.deleteContactEnquiry);

module.exports = router;
