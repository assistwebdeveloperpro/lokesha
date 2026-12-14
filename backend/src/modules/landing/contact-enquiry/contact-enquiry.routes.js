const express = require("express");
const validate = require("../../../middlewares/validate.middleware");
const controller = require("./contact-enquiry.controller");
const { createContactEnquirySchema } = require("./contact-enquiry.validation");

const router = express.Router();

router.post("/", validate(createContactEnquirySchema), controller.createContactEnquiry);

module.exports = router;
