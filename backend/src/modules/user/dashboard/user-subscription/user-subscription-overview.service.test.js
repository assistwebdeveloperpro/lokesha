jest.mock("./user-subscription-overview.repository");
jest.mock("../../../../config/db", () => ({ db: {} }));
jest.mock("../../../shared/subscription/services/subscription-capacity.service");

const repository = require("./user-subscription-overview.repository");
const { getCapacitySummary } = require("../../../shared/subscription/services/subscription-capacity.service");
const service = require("./user-subscription-overview.service");

const NOW = new Date("2026-11-20T10:00:00.000Z");
const PAGING = { page: 1, limit: 10 };
const EXPIRY = new Date("2026-11-27T10:00:00Z");

const summaryOf = (overrides = {}) => ({
  subscriptions: [{ id: "sub-1", additional_listings: 3, expires_at: EXPIRY }],
  free: { listingLimit: 2, leadLimit: 2, validityDays: 30 },
  freeUsed: 2,
  capacity: 5,
  activeListings: 4,
  remaining: 1,
  ...overrides,
});

const historyRow = (overrides = {}) => ({
  id: "sub-1",
  source: "purchase",
  status: "active",
  additional_listings: 3,
  duration_months: 2,
  unit_price: 1000,
  total_amount: 6000,
  starts_at: new Date("2026-11-01T00:00:00Z"),
  expires_at: EXPIRY,
  package_code: "standard",
  package_name: "Standard",
  package_title: "Standard Package",
  ...overrides,
});

beforeEach(() => {
  getCapacitySummary.mockResolvedValue(summaryOf());
  repository.hasAnySubscription.mockResolvedValue(true);
  repository.findLatestOrder.mockResolvedValue(undefined);
});

describe("getOverview", () => {
  it("shows the listing limits and the shared expiry of the active subscriptions", async () => {
    const { summary } = await service.getOverview("user-1", NOW);

    expect(getCapacitySummary).toHaveBeenCalledWith(expect.anything(), "user-1", NOW, { lock: false });
    expect(summary).toEqual({
      state: "active",
      freeListingLimit: 2,
      freeListingsUsed: 2,
      freeLeadLimit: 2,
      freeValidityDays: 30,
      additionalListings: 3,
      totalListingLimit: 5,
      activeListings: 4,
      remainingListings: 1,
      expiresAt: EXPIRY,
      daysLeft: 7,
    });
  });

  it("adds the additional listings of every active subscription", async () => {
    getCapacitySummary.mockResolvedValue(
      summaryOf({ subscriptions: [{ id: "a", additional_listings: 3, expires_at: EXPIRY }, { id: "b", additional_listings: 2, expires_at: EXPIRY }] }),
    );

    const { summary } = await service.getOverview("user-1", NOW);

    expect(summary.additionalListings).toBe(5);
  });

  it.each([
    ["a user who never bought", [], false, "free"],
    ["a user whose subscription ended", [], true, "ended"],
  ])("reports %s", async (_label, subscriptions, hasHistory, state) => {
    getCapacitySummary.mockResolvedValue(summaryOf({ subscriptions, capacity: 2, remaining: 0 }));
    repository.hasAnySubscription.mockResolvedValue(hasHistory);

    const { summary } = await service.getOverview("user-1", NOW);

    expect(summary).toMatchObject({ state, additionalListings: 0, expiresAt: null, daysLeft: null });
  });

  it("shows a recent pending or failed payment and hides an old or paid one", async () => {
    repository.findLatestOrder.mockResolvedValue({ id: "o-1", order_number: "ORD-1", status: "pending", created_at: new Date("2026-11-20T08:00:00Z") });
    expect((await service.getOverview("user-1", NOW)).notice).toMatchObject({ type: "pending", orderNumber: "ORD-1" });

    repository.findLatestOrder.mockResolvedValue({ id: "o-1", order_number: "ORD-1", status: "failed", created_at: new Date("2026-11-18T08:00:00Z") });
    expect((await service.getOverview("user-1", NOW)).notice).toBeNull();

    repository.findLatestOrder.mockResolvedValue({ id: "o-1", order_number: "ORD-1", status: "paid", created_at: new Date("2026-11-20T08:00:00Z") });
    expect((await service.getOverview("user-1", NOW)).notice).toBeNull();
  });
});

describe("getCapacity", () => {
  it("returns what Post Property needs", async () => {
    await expect(service.getCapacity("user-1", NOW)).resolves.toMatchObject({ totalListingLimit: 5, remainingListings: 1 });
  });
});

describe("listHistory", () => {
  it("maps each subscription with its terms and days left", async () => {
    repository.findSubscriptionHistory.mockResolvedValue([historyRow()]);
    repository.countSubscriptionHistory.mockResolvedValue(1);

    const result = await service.listHistory("user-1", PAGING, NOW);

    expect(result).toMatchObject({ total: 1, page: 1, limit: 10 });
    expect(result.items[0]).toMatchObject({
      packageCode: "standard",
      additionalListings: 3,
      durationMonths: 2,
      unitPrice: 1000,
      totalAmount: 6000,
      expiresAt: EXPIRY,
      daysLeft: 7,
    });
  });
});

describe("listPayments", () => {
  it("links a paid order to its invoice", async () => {
    repository.findOrders.mockResolvedValue([
      {
        id: "o-1",
        order_number: "ORD-1",
        status: "paid",
        additional_listings: 2,
        duration_months: 2,
        unit_price: 1000,
        gst_percent: "18.00",
        subtotal_amount: 4000,
        gst_amount: 720,
        total_amount: 4720,
        invoice_id: "inv-1",
        invoice_number: "LOK/2026-27/000001",
      },
    ]);
    repository.countOrders.mockResolvedValue(1);

    const { items } = await service.listPayments("user-1", PAGING);

    expect(items[0]).toMatchObject({ additionalListings: 2, subtotalAmount: 4000, gstPercent: 18, invoice: { id: "inv-1", number: "LOK/2026-27/000001" } });
  });
});

describe("listPropertyUsage", () => {
  it("flags a listing that used up its lead limit", async () => {
    repository.findPropertyLeadUsage.mockResolvedValue([
      { id: "p-1", title: "Sky Heights", listing_number: "100001", status: "published", slot_type: "free", lead_limit: 2, leads_count: "2", expires_at: EXPIRY },
      { id: "p-2", title: "Green Villa", listing_number: "100002", status: "published", slot_type: "standard", lead_limit: null, leads_count: "9", expires_at: EXPIRY },
    ]);
    repository.countPropertyLeadUsage.mockResolvedValue(2);

    const { items } = await service.listPropertyUsage("user-1", PAGING);

    expect(items[0]).toMatchObject({ slotType: "free", leadLimit: 2, leadsReceived: 2, isLimitReached: true });
    expect(items[1]).toMatchObject({ slotType: "standard", leadLimit: null, isLimitReached: false });
  });
});
