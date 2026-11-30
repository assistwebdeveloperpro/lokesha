const express = require("express");
const { validateQuery } = require("../../../middlewares/validate.middleware");
const controller = require("./city-snapshot.controller");
const { querySchema } = require("./city-snapshot.validation");

const router = express.Router();

router.get("/", validateQuery(querySchema), controller.getCitySnapshot);

module.exports = router;
