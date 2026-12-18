jest.mock("./message-templates.repository");

const repository = require("./message-templates.repository");
const { listTemplates, getPlaceholders, createTemplate, updateTemplate, previewTemplate } = require("./message-templates.service");

const UPDATED_AT = new Date("2026-12-21T00:00:00Z");
const row = (overrides = {}) => ({
  id: "template-1",
  channel: "email",
  template_type: "OTP_VERIFICATION",
  name: "OTP Verification",
  description: null,
  regarding: null,
  content: "Hello {{user_name}}, your code is {{otp}}",
  sequence: 1,
  updated_at: UPDATED_AT,
  ...overrides,
});

const INPUT = {
  channel: "email",
  templateType: "OTP_VERIFICATION",
  name: "OTP Verification",
  description: "",
  regarding: "",
  content: "Hello {{user_name}}",
};

const uniqueViolation = () => Object.assign(new Error("duplicate key"), { code: "23505" });

beforeEach(() => jest.resetAllMocks());

describe("listTemplates", () => {
  it("maps rows and derives the display code from sequence and type", async () => {
    repository.findByChannel.mockResolvedValue([row(), row({ id: "template-2", sequence: 12, template_type: "WELCOME" })]);

    const templates = await listTemplates("email");

    expect(templates.map((template) => template.code)).toEqual(["EMAIL_01_OTP_VERIFICATION", "EMAIL_12_WELCOME"]);
    expect(templates[0]).toMatchObject({ templateType: "OTP_VERIFICATION", updatedAt: UPDATED_AT });
  });
});

describe("getPlaceholders", () => {
  it("returns the allowed placeholders of the channel", () => {
    expect(getPlaceholders("email")).toEqual({
      channel: "email",
      placeholders: [
        "user_name",
        "otp",
        "recipient_name",
        "property_title",
        "rejection_reason",
        "resume_url",
        "manage_url",
        "property_url",
      ],
    });
  });
});

describe("createTemplate", () => {
  it("stores empty optional fields as null and returns the mapped template", async () => {
    repository.createWithNextSequence.mockResolvedValue(row({ sequence: 2 }));

    const result = await createTemplate("admin-1", INPUT);

    expect(repository.createWithNextSequence).toHaveBeenCalledWith(
      "email",
      { template_type: "OTP_VERIFICATION", name: "OTP Verification", description: null, regarding: null, content: "Hello {{user_name}}" },
      "admin-1",
    );
    expect(result.code).toBe("EMAIL_02_OTP_VERIFICATION");
  });

  it("maps a duplicate type to 409", async () => {
    repository.createWithNextSequence.mockRejectedValue(uniqueViolation());

    await expect(createTemplate("admin-1", INPUT)).rejects.toMatchObject({ statusCode: 409, message: "Template type already exists" });
  });

  it("rethrows unexpected errors", async () => {
    const failure = new Error("connection lost");
    repository.createWithNextSequence.mockRejectedValue(failure);

    await expect(createTemplate("admin-1", INPUT)).rejects.toBe(failure);
  });
});

describe("updateTemplate", () => {
  it("changes the type and the derived code follows", async () => {
    repository.findById.mockResolvedValue(row());
    repository.updateById.mockResolvedValue(row({ template_type: "LOGIN_OTP" }));

    const result = await updateTemplate("admin-1", "template-1", { ...INPUT, templateType: "LOGIN_OTP" });

    expect(repository.updateById).toHaveBeenCalledWith("template-1", expect.objectContaining({ template_type: "LOGIN_OTP" }), "admin-1");
    expect(result.code).toBe("EMAIL_01_LOGIN_OTP");
  });

  it("maps a change to an existing type to 409", async () => {
    repository.findById.mockResolvedValue(row());
    repository.updateById.mockRejectedValue(uniqueViolation());

    await expect(updateTemplate("admin-1", "template-1", INPUT)).rejects.toMatchObject({ statusCode: 409 });
  });

  it("returns 404 when the template does not exist", async () => {
    repository.findById.mockResolvedValue(undefined);

    await expect(updateTemplate("admin-1", "missing", INPUT)).rejects.toMatchObject({ statusCode: 404 });
    expect(repository.updateById).not.toHaveBeenCalled();
  });

  it("rejects a channel change", async () => {
    repository.findById.mockResolvedValue(row({ channel: "whatsapp" }));

    await expect(updateTemplate("admin-1", "template-1", INPUT)).rejects.toMatchObject({ statusCode: 400 });
  });
});

describe("previewTemplate", () => {
  it("fills the placeholders with sample values and keeps line breaks in the text", () => {
    expect(previewTemplate({ content: "Hi {{user_name}},\nCode: {{otp}}" }).preview).toBe("Hi Rahul Sharma,\nCode: 1234");
  });

  it("returns the styled email with the code box and the branded layout", () => {
    const { html } = previewTemplate({ content: "Hi {{user_name}},\nCode: {{otp}}" });

    expect(html).toContain("Hi Rahul Sharma,<br>Code: <span");
    expect(html).toMatch(/letter-spacing:6px[^>]*>1234<\/span>/);
    expect(html).toContain("Lokesha Realty");
  });

  it("escapes markup typed into the content", () => {
    expect(previewTemplate({ content: "<script>alert(1)</script>" }).html).not.toContain("<script>");
  });

  it("leaves an unknown token as written", () => {
    const result = previewTemplate({ content: "Hi {{typo}}" });

    expect(result.preview).toBe("Hi {{typo}}");
    expect(result.html).toContain("Hi {{typo}}");
  });
});
