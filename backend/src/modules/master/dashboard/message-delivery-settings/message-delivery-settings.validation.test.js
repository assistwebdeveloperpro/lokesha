const { updateDeliverySettingsSchema } = require("./message-delivery-settings.validation");

describe("updateDeliverySettingsSchema", () => {
  it.each([[{ email: false }], [{ whatsapp: true }], [{ email: false, whatsapp: true }]])("accepts %j", (body) => {
    expect(updateDeliverySettingsSchema.validate(body).error).toBeUndefined();
  });

  it("rejects the sms key", () => {
    expect(updateDeliverySettingsSchema.validate({ sms: true }).error.message).toBe("SMS delivery cannot be changed yet");
  });

  it("rejects an empty update", () => {
    expect(updateDeliverySettingsSchema.validate({}).error.message).toBe("Send at least one channel to update");
  });

  it.each([[{ email: "yes" }], [{ whatsapp: 1 }]])("rejects non boolean value %j", (body) => {
    expect(updateDeliverySettingsSchema.validate(body).error).toBeDefined();
  });
});
