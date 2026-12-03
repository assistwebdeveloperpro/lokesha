const express = require("express");
const { validateQuery } = require("../../../middlewares/validate.middleware");
const controller = require("./pg-recently-added.controller");
const { listQuerySchema } = require("./pg-recently-added.validation");

const router = express.Router();

router.get("/", validateQuery(listQuerySchema), controller.listPgRecentlyAdded);

module.exports = router;
