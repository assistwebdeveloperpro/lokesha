jest.mock("./brochure-downloads.repository");

const repository = require("./brochure-downloads.repository");
const { brochureDownloadsListQuerySchema } = require("./brochure-downloads.validation");
const { listDownloads } = require("./brochure-downloads.service");

const row = {
  id: "download-1",
  downloaded_at: "2026-12-11T10:00:00.000Z",
  user_name: "Ravi",
  user_email: "ravi@example.com",
  user_mobile: "9111111111",
  property_id: "prop-1",
  listing_number: "100001",
  property_title: "2 BHK Flat",
  listed_by: "agent",
  property_type: "residential",
  listing_type: "sale",
  locality: "Bopal",
  city: "Ahmedabad",
  price: "7500000.00",
  area_sqft: "1200.00",
  project_name: null,
};

describe("listDownloads", () => {
  it("maps rows into the admin download shape with pagination", async () => {
    repository.findDownloads.mockResolvedValue([row]);
    repository.countDownloads.mockResolvedValue(11);

    const result = await listDownloads({ page: 2, limit: 10 });

    expect(result).toMatchObject({ page: 2, limit: 10, total: 11 });
    expect(result.items[0]).toEqual({
      id: "download-1",
      user: { name: "Ravi", mobile: "9111111111", email: "ravi@example.com" },
      property: {
        id: "prop-1",
        title: "2 BHK Flat",
        listingNumber: 100001,
        listedBy: "agent",
        propertyType: "residential",
        listingType: "sale",
        locality: "Bopal",
        city: "Ahmedabad",
        price: 7500000,
        areaSqft: 1200,
      },
      downloadedAt: "2026-12-11T10:00:00.000Z",
    });
  });

  it("prefers the project name and keeps missing price and area as null", async () => {
    repository.findDownloads.mockResolvedValue([{ ...row, project_name: "Sky Heights", price: null, area_sqft: null }]);
    repository.countDownloads.mockResolvedValue(1);

    const { items } = await listDownloads({ page: 1, limit: 10 });

    expect(items[0].property).toMatchObject({ title: "Sky Heights", price: null, areaSqft: null });
  });
});

describe("brochureDownloadsListQuerySchema", () => {
  const validate = (query) => brochureDownloadsListQuerySchema.validate(query, { stripUnknown: true });

  it("applies the paging defaults", () => {
    expect(validate({}).value).toMatchObject({ page: 1, limit: 10 });
  });

  it("rejects oversized pages", () => {
    expect(validate({ limit: 500 }).error).toBeDefined();
  });
});
