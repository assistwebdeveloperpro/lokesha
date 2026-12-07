jest.mock("fs/promises");

const fs = require("fs/promises");
const path = require("path");
const { STORAGE } = require("../constants/property.constants");
const { getPropertyFilePaths, removePropertyFile, removePropertyFolder } = require("./property-files.service");

const BROCHURE = "brochure-3f1c2a9e-5b7d-4c11-9a3e-2d6f8b0c1e44.pdf";
const PHOTO = "media-3f1c2a9e-5b7d-4c11-9a3e-2d6f8b0c1e44.jpg";

beforeEach(() => fs.rm.mockResolvedValue());

describe("getPropertyFilePaths", () => {
  it("keeps brochures outside the public uploads folder", () => {
    expect(getPropertyFilePaths("p1", BROCHURE)).toEqual({
      absolutePath: path.join(STORAGE.brochuresDir, "p1", BROCHURE),
      publicPath: `/storage/property-brochures/p1/${BROCHURE}`,
    });
  });

  it("keeps other files in the public property folder", () => {
    expect(getPropertyFilePaths("p1", PHOTO)).toEqual({
      absolutePath: path.join(STORAGE.propertiesDir, "p1", PHOTO),
      publicPath: `/uploads/properties/p1/${PHOTO}`,
    });
  });
});

describe("removePropertyFile", () => {
  it("removes a brochure from the private folder", async () => {
    await removePropertyFile("p1", `/storage/property-brochures/p1/${BROCHURE}`);

    expect(fs.rm).toHaveBeenCalledWith(path.join(STORAGE.brochuresDir, "p1", BROCHURE), { force: true });
  });
});

describe("removePropertyFolder", () => {
  it("clears both the public and the private folder", async () => {
    await removePropertyFolder("p1");

    expect(fs.rm).toHaveBeenCalledWith(path.join(STORAGE.propertiesDir, "p1"), { recursive: true, force: true });
    expect(fs.rm).toHaveBeenCalledWith(path.join(STORAGE.brochuresDir, "p1"), { recursive: true, force: true });
  });
});
