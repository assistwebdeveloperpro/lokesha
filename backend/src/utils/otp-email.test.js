jest.mock("../modules/shared/message-templates/repositories/message-template.repository");
jest.mock("./mailer", () => ({ sendMail: jest.fn().mockResolvedValue(undefined) }));

const repository = require("../modules/shared/message-templates/repositories/message-template.repository");
const { sendMail } = require("./mailer");
const { buildOtpEmail, sendOtpEmail } = require("./otp-email");

const TEMPLATE = {
  name: "OTP Verification",
  regarding: "Your code",
  content: "Hello {{user_name}},\nCode: {{otp}}",
};

beforeEach(() => {
  jest.resetAllMocks();
  sendMail.mockResolvedValue(undefined);
  jest.spyOn(console, "error").mockImplementation(() => {});
});

describe("buildOtpEmail", () => {
  it("looks the template up by its stable key and fills the placeholders", async () => {
    repository.findBySystemKey.mockResolvedValue(TEMPLATE);

    const email = await buildOtpEmail({ name: "Asha", otpCode: "4821" });

    expect(repository.findBySystemKey).toHaveBeenCalledWith("email", "otp_verification");
    expect(email.subject).toBe("Your code");
    expect(email.text).toBe("Hello Asha,\nCode: 4821");
    expect(email.html).toContain("Hello Asha,<br>Code: <span");
    expect(email.html).toMatch(/letter-spacing:6px[^>]*>4821<\/span>/);
  });

  it("wraps the body in the branded layout", async () => {
    repository.findBySystemKey.mockResolvedValue(TEMPLATE);

    const { html } = await buildOtpEmail({ name: "Asha", otpCode: "4821" });

    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("Lokesha Realty");
    expect(html).toContain("Segoe UI");
  });

  it("escapes markup in the user name inside the html body", async () => {
    repository.findBySystemKey.mockResolvedValue(TEMPLATE);

    const email = await buildOtpEmail({ name: "<b>Asha</b>", otpCode: "4821" });

    expect(email.html).toContain("&lt;b&gt;Asha&lt;/b&gt;");
    expect(email.html).not.toContain("<b>Asha</b>");
  });

  it("uses the default subject when Regarding is empty and a generic greeting without a name", async () => {
    repository.findBySystemKey.mockResolvedValue({ ...TEMPLATE, regarding: " " });

    const email = await buildOtpEmail({ name: "", otpCode: "4821" });

    expect(email.subject).toBe("Your Lokesha Realty verification code");
    expect(email.text).toContain("Hello there,");
  });

  it("falls back to the built in email when the template is missing", async () => {
    repository.findBySystemKey.mockResolvedValue(undefined);

    const email = await buildOtpEmail({ name: "Asha", otpCode: "4821" });

    expect(email.subject).toBe("Your Lokesha Realty verification code");
    expect(email.text).toContain("Your Lokesha Realty verification code is: 4821");
  });

  it("falls back to the built in email when the lookup fails", async () => {
    repository.findBySystemKey.mockRejectedValue(new Error("connection lost"));

    const email = await buildOtpEmail({ name: "Asha", otpCode: "4821" });

    expect(email.text).toContain("4821");
  });
});

describe("sendOtpEmail", () => {
  it("sends the rendered email to the recipient", async () => {
    repository.findBySystemKey.mockResolvedValue(TEMPLATE);

    await sendOtpEmail({ to: "asha@example.com", name: "Asha", otpCode: "4821" });

    expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({ to: "asha@example.com", subject: "Your code", text: "Hello Asha,\nCode: 4821" }));
  });
});
