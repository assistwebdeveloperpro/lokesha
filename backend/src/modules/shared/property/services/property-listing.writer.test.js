jest.mock("../repositories/property-write.repository");
jest.mock("../utils/property-derive.util", () => ({
  deriveTitle: jest.fn(() => "Title"),
  derivePrice: jest.fn(() => 1000),
  deriveAreaSqft: jest.fn(() => 500),
}));

const { buildPropertyRow } = require("./property-listing.writer");

const buildRow = (user, postingAs) =>
  buildPropertyRow({
    id: "prop-1",
    user,
    value: {
      listingType: "sale",
      propertyType: "residential",
      postingAs,
      address: { locality: "Vesu" },
    },
    listing: { construction: {} },
    rule: {},
    subTypeRow: { id: "st-1", name: "Flat/Apartment" },
    projectId: null,
    groupId: null,
  });

describe("buildPropertyRow posted_as", () => {
  const staff = { id: "staff-1", role: "lokesha_staff" };
  const admin = { adminId: "admin-1", role: "admin" };

  it.each([
    ["lokesha_staff", staff],
    ["admin", admin],
  ])("stores builder_project for %s posting a builder project", (_role, caller) => {
    expect(buildRow(caller, "builder").posted_as).toBe("builder_project");
  });

  it.each([
    ["lokesha_staff", staff, "buyer_owner_tenant"],
    ["admin", admin, "buyer_owner_tenant"],
    ["lokesha_staff", staff, "agent"],
  ])("stores individual_property for %s posting as %s", (_role, caller, postingAs) => {
    expect(buildRow(caller, postingAs).posted_as).toBe("individual_property");
  });

  it("stores null when staff send no postingAs", () => {
    expect(buildRow(staff, undefined).posted_as).toBeNull();
  });

  it("ignores postingAs for normal users", () => {
    expect(buildRow({ id: "user-1", role: "buyer_owner_tenant" }, "builder").posted_as).toBeNull();
  });
});
