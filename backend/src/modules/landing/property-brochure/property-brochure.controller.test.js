jest.mock("./property-brochure.service");

const service = require("./property-brochure.service");
const { AppError } = require("../../shared/property/utils/property.errors");
const { downloadBrochure } = require("./property-brochure.controller");

const download = { propertyId: "prop-1", brochureUrl: "/uploads/b.pdf", absolutePath: "/abs/b.pdf", fileName: "b.pdf" };

function createResponse() {
  const res = { headersSent: false };
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.download = jest.fn();
  return res;
}

const request = { params: { id: "prop-1" }, user: { id: "user-1" } };

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(console, "error").mockImplementation(() => {});
  service.prepareDownload.mockResolvedValue(download);
  service.recordDownload.mockResolvedValue({});
});

afterEach(() => {
  console.error.mockRestore();
});

describe("downloadBrochure", () => {
  it("records the download only after the file was fully sent", async () => {
    const res = createResponse();
    await downloadBrochure(request, res);

    expect(res.download).toHaveBeenCalledWith("/abs/b.pdf", "b.pdf", expect.any(Function));
    expect(service.recordDownload).not.toHaveBeenCalled();

    res.download.mock.calls[0][2]();

    expect(service.recordDownload).toHaveBeenCalledWith("user-1", download);
  });

  it("records nothing when sending the file fails", async () => {
    const res = createResponse();
    await downloadBrochure(request, res);

    res.download.mock.calls[0][2](new Error("aborted"));

    expect(service.recordDownload).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(500);
  });

  it("does not respond twice when the failure happens mid transfer", async () => {
    const res = createResponse();
    res.headersSent = true;
    await downloadBrochure(request, res);

    res.download.mock.calls[0][2](new Error("aborted"));

    expect(res.status).not.toHaveBeenCalled();
    expect(service.recordDownload).not.toHaveBeenCalled();
  });

  it("passes the status and message of a known error through", async () => {
    service.prepareDownload.mockRejectedValue(new AppError("Brochure is not available for this property", 404));
    const res = createResponse();

    await downloadBrochure(request, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: "Brochure is not available for this property" });
    expect(res.download).not.toHaveBeenCalled();
  });

  it("responds 500 for an unexpected error", async () => {
    service.prepareDownload.mockRejectedValue(new Error("db down"));
    const res = createResponse();

    await downloadBrochure(request, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });

  it("keeps the response successful when recording the download fails", async () => {
    service.recordDownload.mockRejectedValue(new Error("db down"));
    const res = createResponse();
    await downloadBrochure(request, res);

    res.download.mock.calls[0][2]();
    await new Promise(process.nextTick);

    expect(res.status).not.toHaveBeenCalled();
    expect(console.error).toHaveBeenCalled();
  });
});
