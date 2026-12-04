const {
  quoteSchema,
  createOrderSchema,
  verifyPaymentSchema,
  pagingQuerySchema,
} = require("./user-subscription.validation");

describe("pagingQuerySchema", () => {
  it("defaults to the first page of ten and converts numeric text", () => {
    expect(pagingQuerySchema.validate({}).value).toEqual({ page: 1, limit: 10 });
    expect(pagingQuerySchema.validate({ page: "2", limit: "5" }).value).toEqual({ page: 2, limit: 5 });
  });

  it.each([[{ page: 0 }], [{ limit: 0 }], [{ limit: 51 }], [{ page: 1.5 }]])("rejects %j", (query) => {
    expect(pagingQuerySchema.validate(query).error).toBeDefined();
  });
});

describe("quoteSchema", () => {
  it("accepts whole listings and months, converting numeric text", () => {
    expect(quoteSchema.validate({ additionalListings: "2", durationMonths: 3 }).value).toEqual({
      additionalListings: 2,
      durationMonths: 3,
    });
  });

  it.each([
    [{}],
    [{ additionalListings: 1 }],
    [{ durationMonths: 1 }],
    [{ additionalListings: 0, durationMonths: 1 }],
    [{ additionalListings: 1, durationMonths: 0 }],
    [{ additionalListings: 1.5, durationMonths: 1 }],
    [{ additionalListings: 1001, durationMonths: 1 }],
    [{ additionalListings: 1, durationMonths: 61 }],
  ])("rejects %j", (body) => {
    expect(quoteSchema.validate(body).error).toBeDefined();
  });
});

describe("createOrderSchema", () => {
  const base = { additionalListings: 2, durationMonths: 2 };

  it("accepts an order without a GSTIN or with an empty one", () => {
    expect(createOrderSchema.validate(base).error).toBeUndefined();
    expect(createOrderSchema.validate({ ...base, gstin: "" }).error).toBeUndefined();
  });

  it("normalises a valid GSTIN to upper case", () => {
    expect(createOrderSchema.validate({ ...base, gstin: " 24aaacc1206d1zm " }).value.gstin).toBe("24AAACC1206D1ZM");
  });

  it.each([["12345"], ["24AAACC1206D1ZMX"], ["ZZAAACC1206D1ZM"]])("rejects the GSTIN %s", (gstin) => {
    expect(createOrderSchema.validate({ ...base, gstin }).error).toBeDefined();
  });

  it("drops an amount sent by the client", () => {
    const { value } = createOrderSchema.validate({ ...base, totalAmount: 1 }, { stripUnknown: true });

    expect(value).toEqual(base);
  });
});

describe("verifyPaymentSchema", () => {
  it("needs the payment id and the signature", () => {
    expect(verifyPaymentSchema.validate({ razorpay_payment_id: "pay_1", razorpay_signature: "abc" }).error).toBeUndefined();
    expect(verifyPaymentSchema.validate({ razorpay_payment_id: "pay_1" }).error).toBeDefined();
    expect(verifyPaymentSchema.validate({ razorpay_signature: "abc" }).error).toBeDefined();
  });
});
