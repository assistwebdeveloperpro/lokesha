const express = require("express");
const { validateQuery } = require("../../../../middlewares/validate.middleware");
const adminAuthMiddleware = require("../../../../middlewares/admin-auth.middleware");
const controller = require("./customer-reviews.controller");
const { customerReviewsListQuerySchema } = require("./customer-reviews.validation");

const router = express.Router();

router.use(adminAuthMiddleware);

router.get("/", validateQuery(customerReviewsListQuerySchema), controller.listReviews);

module.exports = router;
