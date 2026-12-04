const repository = require("./featured-properties.repository");
const { FEATURED_TYPES } = require("./featured-properties.config");
const readRepository = require("../../../shared/property/repositories/property-read.repository");
const mapper = require("../../../shared/property/mappers/property.mapper");
const { AppError } = require("../../../shared/property/utils/property.errors");
const searchRepository = require("../../../landing/property-search/property-search.repository");
const searchMapper = require("../../../landing/property-search/property-search.mapper");

const toNumberOrNull = (value) => (value === null || value === undefined ? null : Number(value));

async function findMainImages(rows) {
  const images = await readRepository.findImagesByPropertyIds(rows.map((row) => row.property_id));
  const imagesByProperty = mapper.groupBy(images, "property_id");

  return (row) => mapper.pickMainImage(mapper.collectRowImages({ member_ids: [row.property_id] }, imagesByProperty));
}

// The fields the public details URL is built from, taken from the same card the landing page uses
async function findDetailsSources(propertyIds, propertyTypes) {
  const cards = await searchRepository.findCardsByPropertyIds(propertyIds, propertyTypes);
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

const toPropertyDto = ({ nameField }, row, mainImage) => ({
  propertyId: row.property_id,
  [nameField]: row.name,
  listingNumber: Number(row.listing_number),
  listerName: row.lister_name,
  locality: row.locality,
  city: row.city,
  priceMin: toNumberOrNull(row.price_min),
  priceMax: toNumberOrNull(row.price_max),
  mainImage: mainImage(row),
});

async function searchProperties(featuredType, { page, limit, ...filters }) {
  const config = FEATURED_TYPES[featuredType];
  const [rows, total] = await Promise.all([
    repository.findEligibleProperties(featuredType, filters, { limit, offset: (page - 1) * limit }),
    repository.countEligibleProperties(featuredType, filters),
  ]);
  const propertyIds = rows.map((row) => row.property_id);
  const [mainImage, detailsSources] = await Promise.all([
    findMainImages(rows),
    config.withDetailsSource ? findDetailsSources(propertyIds, config.propertyTypes) : new Map(),
  ]);

  return {
    items: rows.map((row) => ({
      ...toPropertyDto(config, row, mainImage),
      ...(config.withDetailsSource && { detailsSource: detailsSources.get(row.property_id) ?? null }),
      alreadyAdded: row.already_added,
    })),
    page,
    limit,
    total,
  };
}

async function listEntries(featuredType) {
  const config = FEATURED_TYPES[featuredType];
  const rows = await repository.findEntries(featuredType);
  const mainImage = await findMainImages(rows);

  return {
    items: rows.map((row, index) => ({
      ...toPropertyDto(config, row, mainImage),
      position: index + 1,
      isVisible: row.is_visible,
    })),
    total: rows.length,
  };
}

async function addProperties(featuredType, propertyIds) {
  const { sectionName, eligibleLabel } = FEATURED_TYPES[featuredType];
  const eligibleIds = new Set(await repository.findEligiblePropertyIds(featuredType, propertyIds));
  if (propertyIds.some((id) => !eligibleIds.has(id))) {
    throw new AppError(`Only ${eligibleLabel} can be added to ${sectionName}`, 400);
  }

  const added = await repository.insertEntries(featuredType, propertyIds);
  return { added: added.length, skipped: propertyIds.length - added.length };
}

async function removeProperty(featuredType, propertyId) {
  const removed = await repository.deleteEntry(featuredType, propertyId);
  if (!removed) {
    throw new AppError(`Property is not in ${FEATURED_TYPES[featuredType].sectionName}`, 404);
  }
}

async function saveOrder(featuredType, propertyIds) {
  const saved = await repository.replaceOrder(featuredType, propertyIds);
  if (!saved) {
    throw new AppError(`${FEATURED_TYPES[featuredType].sectionName} list changed, refresh and try again`, 409);
  }
}

module.exports = { searchProperties, listEntries, addProperties, removeProperty, saveOrder };
