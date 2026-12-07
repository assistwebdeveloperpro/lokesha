jest.mock("fs/promises");
jest.mock("./property-brochure.repository");

const fs = require("fs/promises");
const path = require("path");
const repository = require("./property-brochure.repository");
const { STORAGE } = require("../../shared/property/constants/property.constants");
const { prepareDownload, recordDownload } = require("./property-brochure.service");

const brochure = {
  property_id: "prop-2",
  file_path: "/storage/property-brochures/prop-2/brochure-3f1c2a9e-5b7d-4c11-9a3e-2d6f8b0c1e44.pdf",
  original_name: "Sky Heights.pdf",
};

beforeEach(() => {
  repository.findPublishedBrochure.mockResolvedValue(brochure);
  fs.stat.mockResolvedValue({});
});

describe("prepareDownload", () => {
  it("resolves the stored file of the property that owns the brochure", async () => {
    const result = await prepareDownload("prop-1");

    expect(repository.findPublishedBrochure).toHaveBeenCalledWith("prop-1");
    expect(result).toEqual({
      propertyId: "prop-2",
      brochureUrl: brochure.file_path,
      absolutePath: path.join(STORAGE.brochuresDir, "prop-2", path.basename(brochure.file_path)),
      fileName: "Sky Heights.pdf",
    });
  });

  it("falls back to the stored name when the original name is missing", async () => {
    repository.findPublishedBrochure.mockResolvedValue({ ...brochure, original_name: null });

    const result = await prepareDownload("prop-1");

    expect(result.fileName).toBe(path.basename(brochure.file_path));
  });

  it("returns 404 when no published brochure exists", async () => {
    repository.findPublishedBrochure.mockResolvedValue(undefined);

    await expect(prepareDownload("prop-1")).rejects.toMatchObject({ statusCode: 404 });
  });

  it("returns 404 when the file is missing from storage", async () => {
    fs.stat.mockRejectedValue(Object.assign(new Error("missing"), { code: "ENOENT" }));

    await expect(prepareDownload("prop-1")).rejects.toMatchObject({ statusCode: 404 });
  });

  it("rethrows unexpected storage errors", async () => {
    fs.stat.mockRejectedValue(Object.assign(new Error("disk"), { code: "EIO" }));

    await expect(prepareDownload("prop-1")).rejects.toThrow("disk");
  });
});

describe("recordDownload", () => {
  it("stores one row for the user, property and brochure file", async () => {
    repository.insertDownload.mockResolvedValue({ id: "download-1" });

    await recordDownload("user-1", { propertyId: "prop-2", brochureUrl: brochure.file_path });

    expect(repository.insertDownload).toHaveBeenCalledWith({
      user_id: "user-1",
      property_id: "prop-2",
      brochure_url: brochure.file_path,
    });
  });
});
