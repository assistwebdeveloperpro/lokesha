jest.mock("../modules/shared/message-templates/repositories/message-template.repository");
jest.mock("../modules/shared/property/repositories/listing-email.repository");
jest.mock("./mailer", () => ({ sendMail: jest.fn() }));

const templateRepository = require("../modules/shared/message-templates/repositories/message-template.repository");
const listingRepository = require("../modules/shared/property/repositories/listing-email.repository");
const { encodeShortCode } = require("../modules/shared/property/utils/property-short-code.util");
const { sendMail } = require("./mailer");
const { sendListingEmail, resolveRecipient, buildListingEmail } = require("./listing-email");

const TEMPLATE = {
  name: "Listing Rejected",
  regarding: "Needs attention",
  content: 'Hi {{recipient_name}}, "{{property_title}}": {{rejection_reason}}\nFix: {{resume_url}}\nView: {{property_url}}',
};

const LISTING = {
  id: "prop-1",
  title: "3 BHK in Bopal",
  listing_number: 100001,
  listed_by: "buyer_owner_tenant",
  user_name: "Asha",
  user_email: "asha@example.com",
  admin_name: "Staff Sam",
  admin_email: "sam@example.com",
};

const SITE = "https://site.test";

beforeEach(() => {
  jest.resetAllMocks();
  process.env.NEXT_PUBLIC_SITE_URL = `${SITE}/`;
  templateRepository.findBySystemKey.mockResolvedValue(TEMPLATE);
  listingRepository.findListingForEmail.mockResolvedValue(LISTING);
  listingRepository.findLastRejectionReason.mockResolvedValue("Photos are not clear");
  sendMail.mockResolvedValue({ messageId: "m1" });
  jest.spyOn(console, "error").mockImplementation(() => {});
  jest.spyOn(console, "warn").mockImplementation(() => {});
});

afterAll(() => {
  delete process.env.NEXT_PUBLIC_SITE_URL;
});

describe("resolveRecipient", () => {
  it.each(["buyer_owner_tenant", "agent", "builder"])("sends %s listings to the owner", (listedBy) => {
    expect(resolveRecipient({ ...LISTING, listed_by: listedBy }, "listing_approved")).toEqual({
      name: "Asha",
      email: "asha@example.com",
    });
  });

  it("sends staff listings to the staff member for every email", () => {
    expect(resolveRecipient({ ...LISTING, listed_by: "lokesha_staff" }, "listing_approved")).toEqual({
      name: "Staff Sam",
      email: "sam@example.com",
    });
  });

  it("sends admin listings only the details pending email", () => {
    const listing = { ...LISTING, listed_by: "admin" };

    expect(resolveRecipient(listing, "listing_details_pending")).toEqual({ name: "Staff Sam", email: "sam@example.com" });
    expect(resolveRecipient(listing, "listing_approved")).toBeNull();
  });
});

describe("buildListingEmail", () => {
  it("uses regarding as subject and falls back to the template name", () => {
    expect(buildListingEmail(TEMPLATE, {}).subject).toBe("Needs attention");
    expect(buildListingEmail({ ...TEMPLATE, regarding: "  " }, {}).subject).toBe("Listing Rejected");
  });

  it("keeps raw urls in text and links them in html", () => {
    const values = { resume_url: "https://x.test/a?b=1&c=2" };
    const email = buildListingEmail({ name: "n", content: "Go: {{resume_url}}" }, values);

    expect(email.text).toBe("Go: https://x.test/a?b=1&c=2");
    expect(email.html).toContain('<a href="https://x.test/a?b=1&amp;c=2"');
  });

  it("escapes html in the property title", () => {
    const email = buildListingEmail({ name: "n", content: "{{property_title}}" }, { property_title: "<b>x</b>" });

    expect(email.html).toContain("&lt;b&gt;x&lt;/b&gt;");
    expect(email.html).not.toContain("<b>x</b>");
  });
});

describe("sendListingEmail", () => {
  it("looks the template up by key and sends the filled email to the owner", async () => {
    const sent = await sendListingEmail("listing_rejected", "prop-1");

    expect(sent).toBe(true);
    expect(templateRepository.findBySystemKey).toHaveBeenCalledWith("email", "listing_rejected");
    const mail = sendMail.mock.calls[0][0];
    expect(mail.to).toBe("asha@example.com");
    expect(mail.subject).toBe("Needs attention");
    expect(mail.text).toContain('Hi Asha, "3 BHK in Bopal": Photos are not clear');
    expect(mail.text).toContain(`Fix: ${SITE}/user/properties/post-new-properties?edit=prop-1`);
    expect(mail.text).toContain(`View: ${SITE}/p_detail/${encodeShortCode(100001)}`);
  });

  it("uses the property name instead of the configuration title", async () => {
    templateRepository.findBySystemKey.mockResolvedValue({ name: "n", content: "{{property_title}}" });
    listingRepository.findListingForEmail.mockResolvedValue({ ...LISTING, project_name: "Shyam Swastik" });

    await sendListingEmail("listing_approved", "prop-1");

    expect(sendMail.mock.calls[0][0].text).toBe("Shyam Swastik");
  });

  it("builds the manage link from the site url", async () => {
    templateRepository.findBySystemKey.mockResolvedValue({ name: "n", content: "{{manage_url}}" });

    await sendListingEmail("listing_submitted", "prop-1");

    expect(sendMail.mock.calls[0][0].text).toBe(`${SITE}/user/properties/manage-properties`);
  });

  it("reads the rejection reason only for the rejected email", async () => {
    await sendListingEmail("listing_approved", "prop-1");

    expect(listingRepository.findLastRejectionReason).not.toHaveBeenCalled();
  });

  it("uses a fallback reason and name when they are missing", async () => {
    listingRepository.findLastRejectionReason.mockResolvedValue(null);
    listingRepository.findListingForEmail.mockResolvedValue({ ...LISTING, user_name: null });

    await sendListingEmail("listing_rejected", "prop-1");

    expect(sendMail.mock.calls[0][0].text).toContain("Hi there,");
    expect(sendMail.mock.calls[0][0].text).toContain("Some details need to be corrected");
  });

  it("sends nothing to the owner of an admin listing", async () => {
    listingRepository.findListingForEmail.mockResolvedValue({ ...LISTING, listed_by: "admin" });

    expect(await sendListingEmail("listing_approved", "prop-1")).toBe(false);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("skips and logs when the recipient has no email", async () => {
    listingRepository.findListingForEmail.mockResolvedValue({ ...LISTING, user_email: null });

    expect(await sendListingEmail("listing_approved", "prop-1")).toBe(false);
    expect(sendMail).not.toHaveBeenCalled();
    expect(console.warn).toHaveBeenCalled();
  });

  it("returns false when the template or property is missing", async () => {
    templateRepository.findBySystemKey.mockResolvedValue(undefined);
    expect(await sendListingEmail("listing_approved", "prop-1")).toBe(false);

    templateRepository.findBySystemKey.mockResolvedValue(TEMPLATE);
    listingRepository.findListingForEmail.mockResolvedValue(undefined);
    expect(await sendListingEmail("listing_approved", "prop-1")).toBe(false);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("returns false when email delivery is switched off", async () => {
    sendMail.mockResolvedValue(null);

    expect(await sendListingEmail("listing_approved", "prop-1")).toBe(false);
  });

  it("never throws when sending fails", async () => {
    sendMail.mockRejectedValue(new Error("smtp down"));

    await expect(sendListingEmail("listing_approved", "prop-1")).resolves.toBe(false);
    expect(console.error).toHaveBeenCalled();
  });
});
