const repository = require("./plot-land-recently-added.repository");
const { PLOT_LAND_PROPERTY_TYPES } = require("./plot-land-recently-added.constants");
const readRepository = require("../../../shared/property/repositories/property-read.repository");
const mapper = require("../../../shared/property/mappers/property.mapper");
const { AppError } = require("../../../shared/property/utils/property.errors");
const searchRepository = require("../../../landing/property-search/property-search.repository");
const searchMapper = require("../../../landing/property-search/property-search.mapper");

const SECTION_NAME = "Recently Added Plots/Lands";

const toNumberOrNull = (value) => (value === null || value === undefined ? null : Number(value));

async function findMainImages(rows) {
  const images = await readRepository.findImagesByPropertyIds(rows.map((row) => row.property_id));
  const imagesByProperty = mapper.groupBy(images, "property_id");

  return (row) => mapper.pickMainImage(mapper.collectRowImages({ member_ids: [row.property_id] }, imagesByProperty));
}

// The fields the public details URL is built from, taken from the same card the landing page uses
async function findDetailsSources(propertyIds) {
  const cards = await searchRepository.findCardsByPropertyIds(propertyIds, PLOT_LAND_PROPERTY_TYPES);
  const extras = await searchRepository.findCardExtras(cards.flatMap((card) => card.member_ids));

  return new Map(
    cards.flatMap((card) => {
      const listing = searchMapper.toListing(card, extras);
      const source = {
        id: listing.id,
        bedrooms: listing.bedrooms,
        carpetArea: listing.carpetAreaMin,
        carpetAreaUnit: listing.carpetAreaUnit,
        propertySubType: listing.propertySubType,
        propertyType: listing.propertyType,
        listingType: listing.listingType,
        locality: listing.locality,
        city: listing.city,
      };
      return card.member_ids.map((id) => [id, source]);
    })
  );
}

const toPropertyDto = (row, mainImage) => ({
  propertyId: row.property_id,
  title: row.title,
  listingNumber: Number(row.listing_number),
  listerName: row.lister_name,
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
  const [mainImage, detailsSources] = await Promise.all([
    findMainImages(rows),
    findDetailsSources(rows.map((row) => row.property_id)),
  ]);

  return {
    items: rows.map((row) => ({
      ...toPropertyDto(row, mainImage),
      detailsSource: detailsSources.get(row.property_id) ?? null,
      alreadyAdded: row.already_added,
    })),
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
    throw new AppError(`Only published plots and lands can be added to ${SECTION_NAME}`, 400);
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
