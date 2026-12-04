const { updatePackageSchema, auditLogsQuerySchema } = require("./subscription-packages.validation");

describe("updatePackageSchema", () => {
  it("accepts a partial update and trims text", () => {
    const { error, value } = updatePackageSchema.validate({ name: "  Standard  ", gstPercent: 18, benefits: [" Unlimited leads "] });

    expect(error).toBeUndefined();
    expect(value).toEqual({ name: "Standard", gstPercent: 18, benefits: ["Unlimited leads"] });
  });

  it("accepts every editable field", () => {
    const body = {
      name: "Standard",
      displayTitle: "Standard Package",
      description: "",
      benefits: [],
      status: "inactive",
      displayOrder: 2,
      basePrice: 1500,
      gstPercent: 18.5,
      minAdditionalListings: 1,
      maxAdditionalListings: 50,
      minDurationMonths: 1,
      maxDurationMonths: 12,
      freeListingLimit: 2,
      freeLeadLimit: 2,
      freeValidityDays: 30,
    };

    expect(updatePackageSchema.validate(body).error).toBeUndefined();
  });

  it("rejects an empty update", () => {
    expect(updatePackageSchema.validate({}).error.message).toBe("Send at least one field to update");
  });

  it.each([
    [{ status: "deleted" }],
    [{ name: "" }],
    [{ basePrice: -1 }],
    [{ basePrice: 99.5 }],
    [{ gstPercent: 101 }],
    [{ minAdditionalListings: 0 }],
    [{ maxDurationMonths: 61 }],
    [{ freeListingLimit: 0 }],
    [{ freeValidityDays: 0 }],
    [{ benefits: Array(11).fill("x") }],
  ])("rejects %j", (body) => {
    expect(updatePackageSchema.validate(body).error).toBeDefined();
  });

  it("does not allow changing the package code", () => {
    const { value } = updatePackageSchema.validate({ name: "Standard", code: "premium" }, { stripUnknown: true });

    expect(value).toEqual({ name: "Standard" });
  });
});

describe("auditLogsQuerySchema", () => {
  it("defaults the paging", () => {
    expect(auditLogsQuerySchema.validate({}).value).toEqual({ page: 1, limit: 10 });
  });

  it.each([[{ page: 0 }], [{ limit: 51 }]])("rejects %j", (query) => {
    expect(auditLogsQuerySchema.validate(query).error).toBeDefined();
  });
});
