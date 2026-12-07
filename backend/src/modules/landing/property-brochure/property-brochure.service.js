const fs = require("fs/promises");
const path = require("path");
const { AppError } = require("../../shared/property/utils/property.errors");
const filesService = require("../../shared/property/services/property-files.service");
const repository = require("./property-brochure.repository");

const NOT_AVAILABLE_MESSAGE = "Brochure is not available for this property";

async function assertFileExists(absolutePath) {
  try {
    await fs.stat(absolutePath);
  } catch (error) {
    if (error.code === "ENOENT") throw new AppError(NOT_AVAILABLE_MESSAGE, 404);
    throw error;
  }
}

// Resolves the stored file of a published brochure, nothing is recorded yet
async function prepareDownload(propertyId) {
  const brochure = await repository.findPublishedBrochure(propertyId);
  if (!brochure) throw new AppError(NOT_AVAILABLE_MESSAGE, 404);

  const storedName = path.basename(brochure.file_path);
  const { absolutePath } = filesService.getPropertyFilePaths(brochure.property_id, storedName);
  await assertFileExists(absolutePath);

  return {
    propertyId: brochure.property_id,
    brochureUrl: brochure.file_path,
    absolutePath,
    fileName: brochure.original_name || storedName,
  };
}

// Called once the file has been fully sent, so failed attempts leave no record
async function recordDownload(userId, { propertyId, brochureUrl }) {
  return repository.insertDownload({ user_id: userId, property_id: propertyId, brochure_url: brochureUrl });
}

module.exports = { prepareDownload, recordDownload };
