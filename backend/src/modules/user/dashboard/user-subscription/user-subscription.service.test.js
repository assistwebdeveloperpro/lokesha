jest.mock("./user-subscription.repository");
jest.mock("../../../shared/subscription/services/razorpay.service", () => ({
  razorpayService: {
    CURRENCY: "INR",
    getKeyId: jest.fn(() => "rzp_test_key"),
    createOrder: jest.fn(),
    fetchPayment: jest.fn(),
    verifyPaymentSignature: jest.fn(),
  },
}));
jest.mock("../../../shared/subscription/services/subscription-payment.service");

const repository = require("./user-subscription.repository");
const { razorpayService } = require("../../../shared/subscription/services/razorpay.service");
const { confirmPayment } = require("../../../shared/subscription/services/subscription-payment.service");
const service = require("./user-subscription.service");

const NOW = new Date("2026-11-20T10:00:00.000Z");

const standardRow = (overrides = {}) => ({
  id: "pkg-std",
  code: "standard",
  name: "Standard",
  display_title: "Standard Package",
  description: null,
  benefits: [],
  base_price: 1000,
  gst_percent: "18.00",
  min_additional_listings: 1,
  max_additional_listings: 50,
  min_duration_months: 1,
  max_duration_months: 12,
  free_listing_limit: null,
  free_lead_limit: null,
  free_validity_days: null,
  ...overrides,
});

const orderRow = (overrides = {}) => ({
  id: "order-1",
  order_number: "ORD-20261120-AAAA1111",
  user_id: "user-1",
  status: "pending",
  additional_listings: 2,
  duration_months: 2,
  subtotal_amount: 4000,
  gst_amount: 720,
  total_amount: 4720,
  razorpay_order_id: "order_rzp_1",
  paid_at: null,
  ...overrides,
});

beforeEach(() => {
  repository.findPurchasablePackage.mockResolvedValue(standardRow());
  repository.findCheckoutUser.mockResolvedValue({ id: "user-1", name: "Asha Rao", email: "asha@example.com", mobile_number: "9876543210", role: "agent" });
  repository.insertOrder.mockImplementation(async (row) => ({ id: "order-1", paid_at: null, ...row }));
  repository.updateOrder.mockResolvedValue({});
  razorpayService.createOrder.mockResolvedValue({ id: "order_rzp_1" });
});

describe("buildQuote", () => {
  it("prices the choice on the server and shows the end date and the benefit lines", () => {
    const quote = service.buildQuote(standardRow(), { additionalListings: 2, durationMonths: 2 }, NOW);

    expect(quote).toMatchObject({
      packageId: "pkg-std",
      additionalListings: 2,
      durationMonths: 2,
      unitPrice: 1000,
      gstPercent: 18,
      subtotalAmount: 4000,
      gstAmount: 720,
      totalAmount: 4720,
      startsAt: NOW,
      expiresAt: new Date("2027-01-20T10:00:00.000Z"),
      benefits: ["2 Additional Property Listings", "Unlimited Leads", "2 Months Validity"],
    });
  });

  it("follows the base price configured by the admin", () => {
    const quote = service.buildQuote(standardRow({ base_price: 1500, gst_percent: "0.00" }), { additionalListings: 2, durationMonths: 3 }, NOW);

    expect(quote.totalAmount).toBe(9000);
  });

  it("uses singular wording for one listing and one month", () => {
    expect(service.buildQuote(standardRow(), { additionalListings: 1, durationMonths: 1 }, NOW).benefits).toEqual([
      "1 Additional Property Listing",
      "Unlimited Leads",
      "1 Month Validity",
    ]);
  });

  it.each([
    ["too many listings", { additionalListings: 51, durationMonths: 1 }, "SUBSCRIPTION_INVALID_QUANTITY"],
    ["too few months", { additionalListings: 1, durationMonths: 0 }, "SUBSCRIPTION_INVALID_DURATION"],
    ["too many months", { additionalListings: 1, durationMonths: 13 }, "SUBSCRIPTION_INVALID_DURATION"],
  ])("rejects %s", (_label, input, code) => {
    expect(() => service.buildQuote(standardRow(), input, NOW)).toThrow(expect.objectContaining({ statusCode: 400, details: expect.objectContaining({ code }) }));
  });

  it("refuses an online charge below the gateway minimum", () => {
    expect(() => service.buildQuote(standardRow({ base_price: 0 }), { additionalListings: 1, durationMonths: 1 }, NOW)).toThrow(
      expect.objectContaining({ statusCode: 409 }),
    );
  });
});

describe("getQuote and listPackages", () => {
  it("refuses a quote when the package is inactive", async () => {
    repository.findPurchasablePackage.mockResolvedValue(undefined);

    await expect(service.getQuote({ additionalListings: 1, durationMonths: 1 })).rejects.toMatchObject({
      statusCode: 409,
      details: { code: "SUBSCRIPTION_PACKAGE_INACTIVE" },
    });
  });

  it("lists the active packages for users without admin-only fields", async () => {
    repository.findActivePackages.mockResolvedValue([standardRow()]);

    const { items } = await service.listPackages();

    expect(items[0]).toMatchObject({ code: "standard", gstPercent: 18, maxAdditionalListings: 50, basePrice: 1000 });
    expect(items[0]).not.toHaveProperty("status");
    expect(items[0]).not.toHaveProperty("createdAt");
  });
});

describe("createOrder", () => {
  it("saves a priced order, creates the gateway order for the same amount and returns the checkout details", async () => {
    const result = await service.createOrder("user-1", { additionalListings: 2, durationMonths: 2, gstin: "24AAACC1206D1ZM" });

    expect(repository.insertOrder).toHaveBeenCalledWith(
      expect.objectContaining({
        user_id: "user-1",
        package_id: "pkg-std",
        additional_listings: 2,
        duration_months: 2,
        unit_price: 1000,
        subtotal_amount: 4000,
        gst_amount: 720,
        total_amount: 4720,
        status: "created",
        user_gstin: "24AAACC1206D1ZM",
        order_number: expect.stringMatching(/^ORD-\d{8}-[0-9A-F]{8}$/),
      }),
    );
    expect(razorpayService.createOrder).toHaveBeenCalledWith({
      amount: 472000,
      receipt: expect.stringMatching(/^ORD-/),
      notes: { orderId: "order-1", userId: "user-1" },
    });
    expect(repository.updateOrder).toHaveBeenCalledWith("order-1", { razorpay_order_id: "order_rzp_1", status: "pending" });
    expect(result.order).toMatchObject({ id: "order-1", status: "pending", totalAmount: 4720 });
    expect(result.checkout).toMatchObject({
      keyId: "rzp_test_key",
      razorpayOrderId: "order_rzp_1",
      amount: 472000,
      currency: "INR",
      prefill: { name: "Asha Rao", email: "asha@example.com", contact: "9876543210" },
    });
  });

  it("stores no GSTIN when none is given", async () => {
    await service.createOrder("user-1", { additionalListings: 1, durationMonths: 1, gstin: "" });

    expect(repository.insertOrder).toHaveBeenCalledWith(expect.objectContaining({ user_gstin: null }));
  });

  it("fails the saved order and passes the error on when the gateway is down", async () => {
    const gatewayError = Object.assign(new Error("down"), { statusCode: 502 });
    razorpayService.createOrder.mockRejectedValue(gatewayError);

    await expect(service.createOrder("user-1", { additionalListings: 1, durationMonths: 1 })).rejects.toBe(gatewayError);
    expect(repository.updateOrder).toHaveBeenCalledWith("order-1", expect.objectContaining({ status: "failed" }));
  });

  it("creates nothing when the choice is invalid", async () => {
    await expect(service.createOrder("user-1", { additionalListings: 99, durationMonths: 1 })).rejects.toMatchObject({ statusCode: 400 });
    expect(repository.insertOrder).not.toHaveBeenCalled();
    expect(razorpayService.createOrder).not.toHaveBeenCalled();
  });

  it("refuses staff, who have unlimited listings and never buy a plan", async () => {
    repository.findCheckoutUser.mockResolvedValue({ id: "staff-1", role: "lokesha_staff" });

    await expect(service.createOrder("staff-1", { additionalListings: 1, durationMonths: 1 })).rejects.toMatchObject({ statusCode: 403 });
    expect(repository.insertOrder).not.toHaveBeenCalled();
  });

  it("lets a user buy again while an earlier subscription is still active", async () => {
    await expect(service.createOrder("user-1", { additionalListings: 1, durationMonths: 1 })).resolves.toHaveProperty("checkout");
  });
});

describe("verifyPayment", () => {
  const body = { razorpay_payment_id: "pay_1", razorpay_signature: "sig" };

  beforeEach(() => {
    repository.findOrderForUser.mockResolvedValue(orderRow());
    razorpayService.verifyPaymentSignature.mockReturnValue(true);
    razorpayService.fetchPayment.mockResolvedValue({ id: "pay_1", status: "captured" });
    confirmPayment.mockResolvedValue({ order: orderRow({ status: "paid" }) });
  });

  it("checks the signature against the gateway order, confirms with the gateway's own payment and answers paid", async () => {
    const result = await service.verifyPayment("user-1", "order-1", body);

    expect(repository.findOrderForUser).toHaveBeenCalledWith("user-1", "order-1");
    expect(razorpayService.verifyPaymentSignature).toHaveBeenCalledWith({ orderId: "order_rzp_1", paymentId: "pay_1", signature: "sig" });
    expect(confirmPayment).toHaveBeenCalledWith({ orderId: "order-1", payment: { id: "pay_1", status: "captured" } });
    expect(result).toMatchObject({ status: "paid", order: { id: "order-1", status: "paid" } });
  });

  it("answers paid without confirming again when the order is already paid", async () => {
    repository.findOrderForUser.mockResolvedValue(orderRow({ status: "paid" }));

    await expect(service.verifyPayment("user-1", "order-1", body)).resolves.toMatchObject({ status: "paid" });
    expect(confirmPayment).not.toHaveBeenCalled();
  });

  it("rejects a wrong signature before asking the gateway", async () => {
    razorpayService.verifyPaymentSignature.mockReturnValue(false);

    await expect(service.verifyPayment("user-1", "order-1", body)).rejects.toMatchObject({
      statusCode: 400,
      details: { code: "SUBSCRIPTION_PAYMENT_SIGNATURE_INVALID" },
    });
    expect(razorpayService.fetchPayment).not.toHaveBeenCalled();
    expect(confirmPayment).not.toHaveBeenCalled();
  });

  it("answers pending and grants nothing when the payment is not captured yet", async () => {
    razorpayService.fetchPayment.mockResolvedValue({ id: "pay_1", status: "authorized" });

    await expect(service.verifyPayment("user-1", "order-1", body)).resolves.toMatchObject({ status: "pending" });
    expect(confirmPayment).not.toHaveBeenCalled();
  });

  it("answers 404 for an order that is not the user's", async () => {
    repository.findOrderForUser.mockResolvedValue(undefined);

    await expect(service.verifyPayment("user-2", "order-1", body)).rejects.toMatchObject({ statusCode: 404 });
  });

  it("rejects an order that never reached the gateway", async () => {
    repository.findOrderForUser.mockResolvedValue(orderRow({ razorpay_order_id: null }));

    await expect(service.verifyPayment("user-1", "order-1", body)).rejects.toMatchObject({ statusCode: 409 });
  });
});
