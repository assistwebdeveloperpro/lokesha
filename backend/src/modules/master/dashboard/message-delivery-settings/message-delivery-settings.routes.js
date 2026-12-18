const express = require("express");
const validate = require("../../../../middlewares/validate.middleware");
const adminAuthMiddleware = require("../../../../middlewares/admin-auth.middleware");
const controller = require("./message-delivery-settings.controller");
const { updateDeliverySettingsSchema } = require("./message-delivery-settings.validation");

const router = express.Router();

router.use(adminAuthMiddleware);

router.get("/", controller.getSettings);
router.patch("/", validate(updateDeliverySettingsSchema), controller.updateSettings);

module.exports = router;
