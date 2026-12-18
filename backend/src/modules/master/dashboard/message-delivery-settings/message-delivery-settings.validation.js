const Joi = require("joi");

// SMS is read only for now, so the key is rejected instead of silently stripped
const updateDeliverySettingsSchema = Joi.object({
  email: Joi.boolean().strict(),
  whatsapp: Joi.boolean().strict(),
  sms: Joi.forbidden().messages({ "any.unknown": "SMS delivery cannot be changed yet" }),
})
  .min(1)
  .messages({ "object.min": "Send at least one channel to update" });

module.exports = { updateDeliverySettingsSchema };
