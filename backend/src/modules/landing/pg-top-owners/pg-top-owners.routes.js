const express = require("express");
const { validateQuery } = require("../../../middlewares/validate.middleware");
const controller = require("./pg-top-owners.controller");
const { listQuerySchema } = require("./pg-top-owners.validation");

const router = express.Router();

router.get("/", validateQuery(listQuerySchema), controller.listPgTopOwners);

module.exports = router;
