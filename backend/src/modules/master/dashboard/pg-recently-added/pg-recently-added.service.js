const repository = require("./pg-recently-added.repository");
const readRepository = require("../../../shared/property/repositories/property-read.repository");
const mapper = require("../../../shared/property/mappers/property.mapper");
const { AppError } = require("../../../shared/property/utils/property.errors");

const SECTION_NAME = "Recently Added PG";

const toNumberOrNull = (value) => (value === null || value === undefined ? null : Number(value));

async function findMainImages(rows) {
  const images = await readRepository.findImagesByPropertyIds(rows.map((row) => row.property_id));
  const imagesByProperty = mapper.groupBy(images, "property_id");

  return (row) => mapper.pickMainImage(mapper.collectRowImages({ member_ids: [row.property_id] }, imagesByProperty));
}

const toPropertyDto = (row, mainImage) => ({
  propertyId: row.property_id,
  pgName: row.pg_name,
  listingNumber: Number(row.listing_number),
  listerName: row.lister_name,
  publishedAt: row.published_at,
  locality: row.locality,
  city: row.city,
  priceMin: toNumberOrNull(row.price_min),
  priceMax: toNumberOrNull(row.price_max),
  mainImage: mainImage(row),
});

async function searchProperties({ page, limit, ...filters }) {
  const [rows, total] = await Promise.all([
    repository.findEligibleProperties(filters, { limit, offset: (page - 1) * limit }),
    repository.countEligibleProperties(filters),
  ]);
  const mainImage = await findMainImages(rows);

  return {
    items: rows.map((row) => ({ ...toPropertyDto(row, mainImage), alreadyAdded: row.already_added })),
    page,
    limit,
    total,
  };
}

async function listEntries() {
  const rows = await repository.findEntries();
  const mainImage = await findMainImages(rows);

  return {
    items: rows.map((row, index) => ({
      ...toPropertyDto(row, mainImage),
      position: index + 1,
      isVisible: row.is_visible,
    })),
    total: rows.length,
  };
}

async function addProperties(propertyIds) {
  const eligibleIds = new Set(await repository.findEligiblePropertyIds(propertyIds));
  if (propertyIds.some((id) => !eligibleIds.has(id))) {
    throw new AppError(`Only published PG properties can be added to ${SECTION_NAME}`, 400);
  }

  const added = await repository.insertEntries(propertyIds);
  return { added: added.length, skipped: propertyIds.length - added.length };
}

async function removeProperty(propertyId) {
  const removed = await repository.deleteEntry(propertyId);
  if (!removed) {
    throw new AppError(`Property is not in ${SECTION_NAME}`, 404);
  }
}

async function saveOrder(propertyIds) {
  const saved = await repository.replaceOrder(propertyIds);
  if (!saved) {
    throw new AppError(`${SECTION_NAME} list changed, refresh and try again`, 409);
  }
}

module.exports = { searchProperties, listEntries, addProperties, removeProperty, saveOrder };
