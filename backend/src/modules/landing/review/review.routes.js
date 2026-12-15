const express = require("express");
const validate = require("../../../middlewares/validate.middleware");
const controller = require("./review.controller");
const { createReviewSchema } = require("./review.validation");

const router = express.Router();

router.post("/", validate(createReviewSchema), controller.createReview);

module.exports = router;
