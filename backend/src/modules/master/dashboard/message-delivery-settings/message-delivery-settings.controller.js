const service = require("./message-delivery-settings.service");

function handleError(res, error) {
  if (error.statusCode) {
    return res.status(error.statusCode).json({ message: error.message, ...error.details });
  }

  console.error("Message delivery settings error:", error);
  return res.status(500).json({ message: "Something went wrong. Please try again." });
}

const respond = (action) => async (req, res) => {
  try {
    return res.status(200).json(await action(req));
  } catch (error) {
    return handleError(res, error);
  }
};

const getSettings = respond(() => service.getDeliverySettings());
const updateSettings = respond(async (req) => ({
  message: "Delivery settings saved.",
  settings: await service.updateDeliverySettings(req.admin.id, req.body),
}));

module.exports = { getSettings, updateSettings };
