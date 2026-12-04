jest.mock("../repositories/subscription.repository");

const subscriptionRepository = require("../repositories/subscription.repository");
const service = require("./subscription-capacity.service");

const TRX = Symbol("trx");
const NOW = new Date("2026-12-10T10:00:00.000Z");
const EXPIRY = new Date("2027-02-10T10:00:00.000Z");
const USER = { id: "user-1", role: "agent" };

const FREE_PACKAGE = { free_listing_limit: 2, free_lead_limit: 2, free_validity_days: 30 };
const SUBSCRIPTION = { id: "sub-1", user_id: "user-1", additional_listings: 1, expires_at: EXPIRY };

const slotState = (overrides = {}) => ({
  id: "prop-1",
  user_id: "user-1",
  owner_role: "agent",
  status: "pending",
  slot_type: null,
  expires_at: null,
  ...overrides,
});

beforeEach(() => {
  jest.resetAllMocks();
  subscriptionRepository.findPackageByCode.mockResolvedValue(FREE_PACKAGE);
  subscriptionRepository.findActiveSubscriptionsForUpdate.mockResolvedValue([]);
  subscriptionRepository.countFreeSlotsUsed.mockResolvedValue(0);
  subscriptionRepository.countPendingWithoutSlot.mockResolvedValue(0);
  subscriptionRepository.countActiveListings.mockResolvedValue(0);
});

describe("propertyNeedsSlot", () => {
  it("is true for a never-slotted listing and for an expired one", () => {
    expect(service.propertyNeedsSlot(slotState(), NOW)).toBe(true);
    expect(service.propertyNeedsSlot(slotState({ slot_type: "free", expires_at: NOW }), NOW)).toBe(true);
  });

  it("is false for a live slotted listing", () => {
    expect(service.propertyNeedsSlot(slotState({ slot_type: "free", expires_at: EXPIRY }), NOW)).toBe(false);
  });
});

describe("assertCanSubmit", () => {
  it("allows the 2 free listings and refuses a third", async () => {
    await expect(service.assertCanSubmit(TRX, USER, 2, NOW)).resolves.toBeUndefined();
    await expect(service.assertCanSubmit(TRX, USER, 3, NOW)).rejects.toMatchObject({ statusCode: 402 });
  });

  it("subtracts free slots already used or waiting for review", async () => {
    subscriptionRepository.countFreeSlotsUsed.mockResolvedValue(1);
    subscriptionRepository.countPendingWithoutSlot.mockResolvedValue(1);
    await expect(service.assertCanSubmit(TRX, USER, 1, NOW)).rejects.toMatchObject({ statusCode: 402 });
  });

  it("adds the additional listings of every active subscription", async () => {
    subscriptionRepository.findActiveSubscriptionsForUpdate.mockResolvedValue([SUBSCRIPTION, { ...SUBSCRIPTION, id: "sub-2", additional_listings: 2 }]);
    subscriptionRepository.countActiveListings.mockResolvedValue(2);

    await expect(service.assertCanSubmit(TRX, USER, 3, NOW)).resolves.toBeUndefined();
    await expect(service.assertCanSubmit(TRX, USER, 4, NOW)).rejects.toMatchObject({ statusCode: 402 });
  });

  it("never limits admin or staff", async () => {
    await expect(service.assertCanSubmit(TRX, { adminId: "a-1", role: "admin" }, 99, NOW)).resolves.toBeUndefined();
    await expect(service.assertCanSubmit(TRX, { id: "s-1", role: "lokesha_staff" }, 99, NOW)).resolves.toBeUndefined();
    expect(subscriptionRepository.findActiveSubscriptionsForUpdate).not.toHaveBeenCalled();
  });
});

describe("activateListingSlot", () => {
  it("gives a Free listing 30 days and 2 leads", async () => {
    subscriptionRepository.findPropertySlotState.mockResolvedValue(slotState());

    const result = await service.activateListingSlot(TRX, "prop-1", NOW);

    expect(result).toEqual({ slotType: "free", subscriptionId: null });
    expect(subscriptionRepository.markPropertySlotted).toHaveBeenCalledWith(TRX, "prop-1", {
      slotType: "free",
      subscriptionId: null,
      expiresAt: new Date("2027-01-09T10:00:00.000Z"),
      leadLimit: 2,
    });
  });

  it("covers a new listing with the subscription expiry and unlimited leads", async () => {
    subscriptionRepository.findPropertySlotState.mockResolvedValue(slotState());
    subscriptionRepository.findActiveSubscriptionsForUpdate.mockResolvedValue([SUBSCRIPTION]);
    subscriptionRepository.countFreeSlotsUsed.mockResolvedValue(2);
    subscriptionRepository.countActiveListings.mockResolvedValue(3);

    const result = await service.activateListingSlot(TRX, "prop-1", NOW);

    expect(result).toEqual({ slotType: "standard", subscriptionId: "sub-1" });
    expect(subscriptionRepository.markPropertySlotted).toHaveBeenCalledWith(TRX, "prop-1", {
      slotType: "standard",
      subscriptionId: "sub-1",
      expiresAt: EXPIRY,
      leadLimit: null,
    });
  });

  it("refuses a reactivated listing that would exceed the capacity", async () => {
    subscriptionRepository.findPropertySlotState.mockResolvedValue(slotState({ status: "published", slot_type: "standard", expires_at: NOW }));
    subscriptionRepository.findActiveSubscriptionsForUpdate.mockResolvedValue([SUBSCRIPTION]);
    subscriptionRepository.countFreeSlotsUsed.mockResolvedValue(2);
    subscriptionRepository.countActiveListings.mockResolvedValueOnce(3).mockResolvedValueOnce(4);

    await expect(service.activateListingSlot(TRX, "prop-1", NOW)).rejects.toMatchObject({ statusCode: 409 });
  });

  describe("a reopened listing that still holds a valid slot", () => {
    const reopened = () => slotState({ status: "published", slot_type: "standard", expires_at: EXPIRY });

    beforeEach(() => {
      subscriptionRepository.findPropertySlotState.mockResolvedValue(reopened());
      subscriptionRepository.findActiveSubscriptionsForUpdate.mockResolvedValue([SUBSCRIPTION]);
      subscriptionRepository.countFreeSlotsUsed.mockResolvedValue(2);
    });

    it("is refused when the user has no room left for it", async () => {
      subscriptionRepository.countActiveListings.mockResolvedValue(4);

      await expect(service.activateListingSlot(TRX, "prop-1", NOW)).rejects.toMatchObject({ statusCode: 409 });
    });

    it("passes when it fits and keeps its slot", async () => {
      subscriptionRepository.countActiveListings.mockResolvedValue(3);

      await expect(service.activateListingSlot(TRX, "prop-1", NOW)).resolves.toBeNull();
      expect(subscriptionRepository.markPropertySlotted).not.toHaveBeenCalled();
    });
  });

  it("refuses when the free slots are used and no subscription is active", async () => {
    subscriptionRepository.findPropertySlotState.mockResolvedValue(slotState());
    subscriptionRepository.countFreeSlotsUsed.mockResolvedValue(2);

    await expect(service.activateListingSlot(TRX, "prop-1", NOW)).rejects.toMatchObject({ statusCode: 409 });
    expect(subscriptionRepository.markPropertySlotted).not.toHaveBeenCalled();
  });

  it("refuses an expired Free listing without a subscription", async () => {
    subscriptionRepository.findPropertySlotState.mockResolvedValue(slotState({ slot_type: "free", expires_at: NOW }));
    subscriptionRepository.countFreeSlotsUsed.mockResolvedValue(1);

    await expect(service.activateListingSlot(TRX, "prop-1", NOW)).rejects.toMatchObject({ statusCode: 409 });
  });

  it("skips a live listing, staff owners and ownerless properties", async () => {
    subscriptionRepository.findPropertySlotState.mockResolvedValueOnce(slotState({ slot_type: "free", expires_at: EXPIRY }));
    subscriptionRepository.findPropertySlotState.mockResolvedValueOnce(slotState({ owner_role: "lokesha_staff" }));
    subscriptionRepository.findPropertySlotState.mockResolvedValueOnce(slotState({ user_id: null }));

    expect(await service.activateListingSlot(TRX, "a", NOW)).toBeNull();
    expect(await service.activateListingSlot(TRX, "b", NOW)).toBeNull();
    expect(await service.activateListingSlot(TRX, "c", NOW)).toBeNull();
    expect(subscriptionRepository.markPropertySlotted).not.toHaveBeenCalled();
  });
});

describe("applyPurchasedSubscription", () => {
  it("moves every active subscription and live listing to the new expiry", async () => {
    subscriptionRepository.applySubscriptionToProperties.mockResolvedValue(3);

    const upgraded = await service.applyPurchasedSubscription(TRX, SUBSCRIPTION, NOW);

    expect(upgraded).toBe(3);
    expect(subscriptionRepository.setActiveSubscriptionsExpiry).toHaveBeenCalledWith(TRX, "user-1", EXPIRY, NOW);
    expect(subscriptionRepository.applySubscriptionToProperties).toHaveBeenCalledWith(TRX, "user-1", {
      subscriptionId: "sub-1",
      expiresAt: EXPIRY,
      now: NOW,
    });
  });
});
