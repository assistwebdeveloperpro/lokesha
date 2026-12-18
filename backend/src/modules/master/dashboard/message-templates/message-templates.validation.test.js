const { templateBodySchema, previewSchema, channelQuerySchema } = require("./message-templates.validation");

const VALID_BODY = {
  channel: "email",
  templateType: "otp_verification",
  name: "OTP Verification",
  content: "Hello {{user_name}}, your code is {{otp}}",
};

describe("templateBodySchema", () => {
  it("normalises the template type to uppercase with underscores", () => {
    const { error, value } = templateBodySchema.validate({ ...VALID_BODY, templateType: "  welcome mail " });

    expect(error).toBeUndefined();
    expect(value.templateType).toBe("WELCOME_MAIL");
  });

  it("accepts optional description and regarding as empty strings", () => {
    expect(templateBodySchema.validate({ ...VALID_BODY, description: "", regarding: "" }).error).toBeUndefined();
  });

  it("accepts placeholders written with inner spaces", () => {
    expect(templateBodySchema.validate({ ...VALID_BODY, content: "Hi {{ user_name }}" }).error).toBeUndefined();
  });

  it("rejects an unknown placeholder and names it", () => {
    const { error } = templateBodySchema.validate({ ...VALID_BODY, content: "Hi {{first_name}}" });

    expect(error.message).toBe("Unknown placeholder: first_name");
  });

  it.each(["whatsapp", "sms"])("rejects the %s channel as not supported yet", (channel) => {
    expect(templateBodySchema.validate({ ...VALID_BODY, channel }).error.message).toBe("This channel is not supported yet");
  });

  it.each([
    [{ templateType: "" }],
    [{ templateType: "OTP-CODE" }],
    [{ templateType: "x".repeat(101) }],
    [{ name: "" }],
    [{ name: "x".repeat(151) }],
    [{ content: "" }],
    [{ regarding: "x".repeat(256) }],
  ])("rejects %j", (override) => {
    expect(templateBodySchema.validate({ ...VALID_BODY, ...override }).error).toBeDefined();
  });
});

describe("previewSchema", () => {
  it("accepts content with any token so typos stay visible in the preview", () => {
    expect(previewSchema.validate({ channel: "email", content: "Hi {{typo}}" }).error).toBeUndefined();
  });

  it("requires content", () => {
    expect(previewSchema.validate({ channel: "email" }).error.message).toBe("Content is required");
  });
});

describe("channelQuerySchema", () => {
  it("defaults to email", () => {
    expect(channelQuerySchema.validate({}).value).toEqual({ channel: "email" });
  });

  it("rejects an unknown channel", () => {
    expect(channelQuerySchema.validate({ channel: "push" }).error).toBeDefined();
  });
});
