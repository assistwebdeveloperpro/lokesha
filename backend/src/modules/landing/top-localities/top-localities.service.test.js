jest.mock("./top-localities.repository");

const repository = require("./top-localities.repository");
const { listTopLocalities } = require("./top-localities.service");

describe("listTopLocalities", () => {
  it("keeps the repository order and converts counts to numbers", async () => {
    repository.findLocalityCounts.mockResolvedValue([
      { locality: "Bopal", property_count: "10" },
      { locality: "Iskcon", property_count: "5" },
    ]);

    const result = await listTopLocalities({ listingType: "sale", category: "residential" });

    expect(result.items).toEqual([
      { locality: "Bopal", propertyCount: 10 },
      { locality: "Iskcon", propertyCount: 5 },
    ]);
  });

  it("drops localities without listed properties", async () => {
    repository.findLocalityCounts.mockResolvedValue([
      { locality: "Bopal", property_count: "2" },
      { locality: "Satellite", property_count: "0" },
    ]);

    const result = await listTopLocalities({ listingType: "sale", category: "residential" });

    expect(result.items).toEqual([{ locality: "Bopal", propertyCount: 2 }]);
  });
});
