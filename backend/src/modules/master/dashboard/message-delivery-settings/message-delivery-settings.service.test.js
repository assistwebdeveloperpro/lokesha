jest.mock("./message-delivery-settings.repository");

const repository = require("./message-delivery-settings.repository");
const { getDeliverySettings, getEnabledChannels, updateDeliverySettings } = require("./message-delivery-settings.service");

const UPDATED_AT = new Date("2026-12-21T00:00:00Z");
const row = (overrides = {}) => ({ email_enabled: true, whatsapp_enabled: false, sms_enabled: false, updated_at: UPDATED_AT, ...overrides });

beforeEach(() => jest.resetAllMocks());

describe("getDeliverySettings", () => {
  it("maps the stored row", async () => {
    repository.findSettings.mockResolvedValue(row({ whatsapp_enabled: true }));

    await expect(getDeliverySettings()).resolves.toEqual({ email: true, whatsapp: true, sms: false, updatedAt: UPDATED_AT });
  });

  it("returns the defaults when the row does not exist yet", async () => {
    repository.findSettings.mockResolvedValue(undefined);

    await expect(getDeliverySettings()).resolves.toEqual({ email: true, whatsapp: false, sms: false, updatedAt: null });
  });
});

describe("getEnabledChannels", () => {
  it("lists only the channels that are on", async () => {
    repository.findSettings.mockResolvedValue(row({ whatsapp_enabled: true }));

    await expect(getEnabledChannels()).resolves.toEqual(["email", "whatsapp"]);
  });
});

describe("updateDeliverySettings", () => {
  it("saves only the sent channel under its column name", async () => {
    repository.findSettings.mockResolvedValue(row());
    repository.saveSettings.mockResolvedValue(row({ whatsapp_enabled: true }));

    const result = await updateDeliverySettings("admin-1", { whatsapp: true });

    expect(repository.saveSettings).toHaveBeenCalledWith({ whatsapp_enabled: true }, "admin-1");
    expect(result).toMatchObject({ email: true, whatsapp: true });
  });

  it("allows email to be switched off while whatsapp is on", async () => {
    repository.findSettings.mockResolvedValue(row({ whatsapp_enabled: true }));
    repository.saveSettings.mockResolvedValue(row({ email_enabled: false, whatsapp_enabled: true }));

    await expect(updateDeliverySettings("admin-1", { email: false })).resolves.toMatchObject({ email: false, whatsapp: true });
  });

  it("rejects a change that would switch every channel off", async () => {
    repository.findSettings.mockResolvedValue(row());

    await expect(updateDeliverySettings("admin-1", { email: false })).rejects.toMatchObject({
      statusCode: 400,
      message: "At least one channel must be enabled",
    });
    expect(repository.saveSettings).not.toHaveBeenCalled();
  });

  it("accepts switching email off and whatsapp on in one request", async () => {
    repository.findSettings.mockResolvedValue(row());
    repository.saveSettings.mockResolvedValue(row({ email_enabled: false, whatsapp_enabled: true }));

    await expect(updateDeliverySettings("admin-1", { email: false, whatsapp: true })).resolves.toMatchObject({ email: false, whatsapp: true });
  });
});
