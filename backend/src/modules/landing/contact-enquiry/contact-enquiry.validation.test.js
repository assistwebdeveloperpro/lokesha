const { createContactEnquirySchema } = require("./contact-enquiry.validation");

const valid = {
  fullName: "  Rahul Sharma ",
  mobileNumber: "9876543210",
  message: "I want to list my property",
};
const validate = (body) => createContactEnquirySchema.validate(body, { abortEarly: false, stripUnknown: true });

describe("createContactEnquirySchema", () => {
  it("accepts the required fields and defaults the optional ones to null", () => {
    const { value, error } = validate(valid);

    expect(error).toBeUndefined();
    expect(value.fullName).toBe("Rahul Sharma");
    expect(value.email).toBeNull();
    expect(value.city).toBeNull();
  });

  it("treats empty optional fields as missing", () => {
    const { value, error } = validate({ ...valid, email: "", city: "  " });

    expect(error).toBeUndefined();
    expect(value.email).toBeNull();
    expect(value.city).toBeNull();
  });

  it("lowercases a valid email", () => {
    expect(validate({ ...valid, email: "Rahul@Example.com" }).value.email).toBe("rahul@example.com");
  });

  it("rejects a bad mobile number, email and a missing message", () => {
    expect(validate({ ...valid, mobileNumber: "12345" }).error).toBeDefined();
    expect(validate({ ...valid, mobileNumber: "98765abcde" }).error).toBeDefined();
    expect(validate({ ...valid, email: "not-an-email" }).error).toBeDefined();
    expect(validate({ ...valid, message: "   " }).error).toBeDefined();
  });

  it("rejects too long text and strips unknown fields", () => {
    expect(validate({ ...valid, message: "a".repeat(1001) }).error).toBeDefined();
    expect(validate({ ...valid, id: "x" }).value).not.toHaveProperty("id");
  });
});
