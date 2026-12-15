const { createReviewSchema } = require("./review.validation");

const valid = {
  name: "  Rahul Sharma ",
  mobileNumber: "9876543210",
  email: "Rahul@Example.com",
};
const validate = (body) => createReviewSchema.validate(body, { abortEarly: false, stripUnknown: true });

describe("createReviewSchema", () => {
  it("accepts the required fields, defaults rating to 5 and description to null", () => {
    const { value, error } = validate(valid);

    expect(error).toBeUndefined();
    expect(value).toMatchObject({ name: "Rahul Sharma", email: "rahul@example.com", rating: 5, description: null });
  });

  it("treats an empty description as missing", () => {
    expect(validate({ ...valid, description: "  " }).value.description).toBeNull();
  });

  it("rejects a missing name, bad mobile number and missing or bad email", () => {
    expect(validate({ ...valid, name: " " }).error).toBeDefined();
    expect(validate({ ...valid, mobileNumber: "12345" }).error).toBeDefined();
    expect(validate({ ...valid, email: "" }).error).toBeDefined();
    expect(validate({ ...valid, email: "not-an-email" }).error).toBeDefined();
  });

  it("rejects a rating outside 1 to 5", () => {
    expect(validate({ ...valid, rating: 0 }).error).toBeDefined();
    expect(validate({ ...valid, rating: 6 }).error).toBeDefined();
    expect(validate({ ...valid, rating: 3.5 }).error).toBeDefined();
    expect(validate({ ...valid, rating: 4 }).error).toBeUndefined();
  });

  it("rejects a too long description and strips unknown fields", () => {
    expect(validate({ ...valid, description: "a".repeat(1001) }).error).toBeDefined();
    expect(validate({ ...valid, id: "x" }).value).not.toHaveProperty("id");
  });
});
