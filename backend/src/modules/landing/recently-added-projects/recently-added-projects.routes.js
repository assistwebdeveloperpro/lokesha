const express = require("express");
const { validateQuery } = require("../../../middlewares/validate.middleware");
const controller = require("./recently-added-projects.controller");
const { listQuerySchema } = require("./recently-added-projects.validation");

const router = express.Router();

router.get("/", validateQuery(listQuerySchema), controller.listRecentlyAddedProjects);

module.exports = router;
