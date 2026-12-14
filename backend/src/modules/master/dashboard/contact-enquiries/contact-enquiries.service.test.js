jest.mock("../../../../config/db", () => ({ db: {} }));
jest.mock("./contact-enquiries.repository");

const repository = require("./contact-enquiries.repository");
const { listContactEnquiries, deleteContactEnquiry } = require("./contact-enquiries.service");

const row = {
  id: "e1",
  full_name: "Rahul Sharma",
  mobile_number: "9876543210",
  email: null,
  city: "Ahmedabad",
  message: "Hello",
  created_at: "2026-12-14T10:00:00.000Z",
};

beforeEach(() => {
  jest.clearAllMocks();
  repository.findContactEnquiries.mockResolvedValue([row]);
  repository.countContactEnquiries.mockResolvedValue(25);
});

describe("listContactEnquiries", () => {
  it("maps rows to the response shape", async () => {
    const result = await listContactEnquiries({ page: 1, limit: 10 });

    expect(result).toMatchObject({ page: 1, limit: 10, total: 25 });
    expect(result.items[0]).toEqual({
      id: "e1",
      fullName: "Rahul Sharma",
      mobileNumber: "9876543210",
      email: null,
      city: "Ahmedabad",
      message: "Hello",
      createdAt: row.created_at,
    });
  });

  it("moves to the page holding the requested enquiry", async () => {
    repository.countContactEnquiriesBefore.mockResolvedValue(14);

    const result = await listContactEnquiries({ page: 1, limit: 10, enquiryId: "e1" });

    expect(result.page).toBe(2);
    expect(repository.findContactEnquiries).toHaveBeenCalledWith(expect.objectContaining({ page: 2 }));
  });

  it("keeps the requested page when the enquiry is missing", async () => {
    repository.countContactEnquiriesBefore.mockResolvedValue(null);

    const result = await listContactEnquiries({ page: 3, limit: 10, enquiryId: "gone" });

    expect(result.page).toBe(3);
  });
});

describe("deleteContactEnquiry", () => {
  it("returns the id of the deleted enquiry", async () => {
    repository.softDeleteContactEnquiry.mockResolvedValue({ id: "e1" });

    await expect(deleteContactEnquiry("e1")).resolves.toEqual({ id: "e1" });
  });

  it("throws 404 when the enquiry is missing or already deleted", async () => {
    repository.softDeleteContactEnquiry.mockResolvedValue(undefined);

    await expect(deleteContactEnquiry("e1")).rejects.toMatchObject({ statusCode: 404 });
  });
});
