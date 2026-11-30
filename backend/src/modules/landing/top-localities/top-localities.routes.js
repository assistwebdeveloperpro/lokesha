const express = require("express");
const { validateQuery } = require("../../../middlewares/validate.middleware");
const controller = require("./top-localities.controller");
const { listQuerySchema } = require("./top-localities.validation");

const router = express.Router();

router.get("/", validateQuery(listQuerySchema), controller.listTopLocalities);

module.exports = router;
