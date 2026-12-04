jest.mock("./subscription-packages.repository");

const repository = require("./subscription-packages.repository");
const service = require("./subscription-packages.service");

const TRX = Symbol("trx");
const ADMIN = { id: "admin-1" };
const PACKAGE_ID = "3f2b8a52-6c5e-4d0e-9f53-0a1c2d3e4f50";

const standardRow = (overrides = {}) => ({
  id: PACKAGE_ID,
  code: "standard",
  name: "Standard",
  display_title: "Standard Package",
  description: null,
  benefits: ["Unlimited leads"],
  status: "active",
  display_order: 2,
  base_price: 100000,
  gst_percent: "18.00",
  min_additional_listings: 1,
  max_additional_listings: 50,
  min_duration_months: 1,
  max_duration_months: 12,
  free_listing_limit: null,
  free_lead_limit: null,
  free_validity_days: null,
  created_at: new Date("2026-11-20T00:00:00Z"),
  updated_at: new Date("2026-11-20T00:00:00Z"),
  ...overrides,
});

const freeRow = (overrides = {}) =>
  standardRow({
    code: "free",
    name: "Free",
    base_price: 0,
    gst_percent: "0.00",
    max_additional_listings: 1,
    max_duration_months: 1,
    free_listing_limit: 2,
    free_lead_limit: 2,
    free_validity_days: 30,
    ...overrides,
  });

beforeEach(() => {
  repository.runInTransaction.mockImplementation((callback) => callback(TRX));
  repository.findByIdForUpdate.mockResolvedValue(standardRow());
  repository.updateById.mockImplementation(async (_trx, _id, columns) => ({ ...standardRow(), ...columns }));
});

describe("listPackages and getPackage", () => {
  it("maps rows to the API shape with a numeric GST rate", async () => {
    repository.findAll.mockResolvedValue([standardRow()]);

    const { items } = await service.listPackages();

    expect(items[0]).toMatchObject({
      id: PACKAGE_ID,
      code: "standard",
      displayTitle: "Standard Package",
      description: "",
      basePrice: 100000,
      gstPercent: 18,
    });
  });

  it("returns 404 for an unknown package", async () => {
    repository.findById.mockResolvedValue(undefined);

    await expect(service.getPackage(PACKAGE_ID)).rejects.toMatchObject({ statusCode: 404 });
  });
});

describe("updatePackage", () => {
  it("saves only the changed fields and writes one audit row with old and new values", async () => {
    const result = await service.updatePackage(ADMIN, PACKAGE_ID, { basePrice: 150000, name: "Standard", gstPercent: 18 });

    expect(repository.updateById).toHaveBeenCalledWith(TRX, PACKAGE_ID, { base_price: 150000 });
    expect(repository.insertAuditLog).toHaveBeenCalledWith(TRX, {
      packageId: PACKAGE_ID,
      adminId: "admin-1",
      changes: { basePrice: { from: 100000, to: 150000 } },
    });
    expect(result.basePrice).toBe(150000);
  });

  it("stores benefits as JSON", async () => {
    await service.updatePackage(ADMIN, PACKAGE_ID, { benefits: ["Unlimited leads", "Priority support"] });

    expect(repository.updateById).toHaveBeenCalledWith(TRX, PACKAGE_ID, {
      benefits: JSON.stringify(["Unlimited leads", "Priority support"]),
    });
  });

  it("changes nothing and writes no audit row when the values are the same", async () => {
    const result = await service.updatePackage(ADMIN, PACKAGE_ID, { name: "Standard", gstPercent: 18, benefits: ["Unlimited leads"] });

    expect(result.name).toBe("Standard");
    expect(repository.updateById).not.toHaveBeenCalled();
    expect(repository.insertAuditLog).not.toHaveBeenCalled();
  });

  it("returns 404 when the package is missing", async () => {
    repository.findByIdForUpdate.mockResolvedValue(undefined);

    await expect(service.updatePackage(ADMIN, PACKAGE_ID, { name: "X" })).rejects.toMatchObject({ statusCode: 404 });
  });

  it("rejects a range that the merged values break", async () => {
    await expect(service.updatePackage(ADMIN, PACKAGE_ID, { minAdditionalListings: 60 })).rejects.toMatchObject({
      statusCode: 400,
      details: { fields: { maxAdditionalListings: expect.any(String) } },
    });
    await expect(service.updatePackage(ADMIN, PACKAGE_ID, { maxDurationMonths: 1, minDurationMonths: 2 })).rejects.toMatchObject({
      details: { fields: { maxDurationMonths: expect.any(String) } },
    });
    expect(repository.updateById).not.toHaveBeenCalled();
  });

  it("keeps free-grant settings off the paid package", async () => {
    await expect(service.updatePackage(ADMIN, PACKAGE_ID, { freeListingLimit: 5 })).rejects.toMatchObject({
      statusCode: 400,
      details: { fields: { freeListingLimit: expect.any(String) } },
    });
  });

  describe("the Free package", () => {
    beforeEach(() => repository.findByIdForUpdate.mockResolvedValue(freeRow()));

    it("accepts the free-grant settings", async () => {
      repository.updateById.mockImplementation(async (_trx, _id, columns) => ({ ...freeRow(), ...columns }));

      const result = await service.updatePackage(ADMIN, PACKAGE_ID, { freeListingLimit: 3, freeLeadLimit: 5 });

      expect(repository.updateById).toHaveBeenCalledWith(TRX, PACKAGE_ID, { free_listing_limit: 3, free_lead_limit: 5 });
      expect(result.freeListingLimit).toBe(3);
    });

    it("has no price or purchase limits", async () => {
      await expect(service.updatePackage(ADMIN, PACKAGE_ID, { basePrice: 100 })).rejects.toMatchObject({
        details: { fields: { basePrice: expect.any(String) } },
      });
    });

    it("cannot be deactivated", async () => {
      await expect(service.updatePackage(ADMIN, PACKAGE_ID, { status: "inactive" })).rejects.toMatchObject({
        details: { fields: { status: "The Free package cannot be deactivated" } },
      });
      expect(repository.updateById).not.toHaveBeenCalled();
    });
  });

  it("can deactivate the paid package", async () => {
    await service.updatePackage(ADMIN, PACKAGE_ID, { status: "inactive" });

    expect(repository.updateById).toHaveBeenCalledWith(TRX, PACKAGE_ID, { status: "inactive" });
  });
});

describe("listAuditLogs", () => {
  it("returns the history with the admin who made each change", async () => {
    repository.findById.mockResolvedValue(standardRow());
    repository.findAuditLogs.mockResolvedValue([
      { id: "log-1", admin_id: "admin-1", admin_name: "Asha", changes: { name: { from: "A", to: "B" } }, created_at: new Date("2026-11-20T00:00:00Z") },
      { id: "log-2", admin_id: null, admin_name: null, changes: {}, created_at: new Date("2026-11-19T00:00:00Z") },
    ]);
    repository.countAuditLogs.mockResolvedValue(2);

    const result = await service.listAuditLogs(PACKAGE_ID, { page: 1, limit: 10 });

    expect(result).toMatchObject({ page: 1, limit: 10, total: 2 });
    expect(result.items[0]).toMatchObject({ id: "log-1", admin: { id: "admin-1", name: "Asha" } });
    expect(result.items[1].admin).toBeNull();
  });

  it("returns 404 for an unknown package", async () => {
    repository.findById.mockResolvedValue(undefined);

    await expect(service.listAuditLogs(PACKAGE_ID, { page: 1, limit: 10 })).rejects.toMatchObject({ statusCode: 404 });
  });
});
