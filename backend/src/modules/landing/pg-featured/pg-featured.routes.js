const express = require("express");
const { validateQuery } = require("../../../middlewares/validate.middleware");
const controller = require("./pg-featured.controller");
const { listQuerySchema } = require("./pg-featured.validation");

const router = express.Router();

router.get("/", validateQuery(listQuerySchema), controller.listPgFeatured);

module.exports = router;
