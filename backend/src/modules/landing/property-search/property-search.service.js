const repository = require("./property-search.repository");
const mapper = require("./property-search.mapper");
const { searchQuerySchema } = require("./property-search.validation");
const { normalizeText } = require("./property-search.filters");
const {
  SIMILAR_LIMIT,
  OTHER_LOCALITIES_LIMIT,
  OTHER_LOCALITY_CHIPS_LIMIT,
  SUGGESTIONS_PER_KIND,
} = require("./property-search.constants");
const readRepository = require("../../shared/property/repositories/property-read.repository");
const { getRule } = require("../../shared/property/constants/property.constants");
const { AppError } = require("../../shared/property/utils/property.errors");
const { decodeShortCode } = require("../../shared/property/utils/property-short-code.util");


const buildFilters = (values) => searchQuerySchema.validate(values).value;

async function toListings(rows) {
  const extras = await repository.findCardExtras(rows.flatMap((row) => row.member_ids));
  return rows.map((row) => mapper.toListing(row, extras));
}


async function findOtherLocalityListings(filters) {
  const relaxed = buildFilters({ listingType: filters.listingType, category: filters.category, city: filters.city });
  const rows = await repository.findListings(relaxed, {
    limit: OTHER_LOCALITIES_LIMIT,
    offset: 0,
    excludeLocalities: filters.localities.map(normalizeText),
  });

  return toListings(rows);
}

// Other localities of the searched city that still match the remaining filters
async function findOtherLocalityStats(filters) {
  if (!filters.localities.length || !filters.city) return { total: 0, localities: [] };

  const localities = await repository.countListingsByLocality(
    { ...filters, localities: [] },
    filters.localities.map(normalizeText)
  );

  return {
    total: localities.reduce((sum, { count }) => sum + count, 0),
    localities: localities.slice(0, OTHER_LOCALITY_CHIPS_LIMIT),
  };
}

async function searchProperties(filters) {
  const { page, pageSize } = filters;
  const [total, rows, otherLocalityStats] = await Promise.all([
    repository.countListings(filters),
    repository.findListings(filters, { limit: pageSize, offset: (page - 1) * pageSize }),
    findOtherLocalityStats(filters),
  ]);

  return {
    items: await toListings(rows),
    page,
    pageSize,
    total,
    otherLocalities: total === 0 && filters.city ? await findOtherLocalityListings(filters) : [],
    otherLocalityStats,
  };
}

async function findSimilarListings(property, card) {
  const baseFilters = {
    listingType: property.listing_type,
    category: mapper.FORM_TYPE_BY_DB_TYPE[property.property_type],
    subTypes: property.sub_type_slug,
    ...(property.city && { city: property.city }),
  };
  const options = { limit: SIMILAR_LIMIT, offset: 0, excludeIds: card.member_ids };

  if (property.locality) {
    const localityRows = await repository.findListings(buildFilters({ ...baseFilters, localities: property.locality }), options);
    if (localityRows.length) {
      return { listings: await toListings(localityRows), scope: "locality" };
    }
  }

  const cityRows = await repository.findListings(buildFilters(baseFilters), options);

  return { listings: await toListings(cityRows), scope: "city" };
}

async function getPropertyDetails(id) {
  const property = await repository.findPublishedProperty(id);
  if (!property) {
    throw new AppError("Property not found", 404);
  }

  const rule = getRule(mapper.FORM_TYPE_BY_DB_TYPE[property.property_type], property.sub_type_slug);
  const isSale = property.listing_type === "sale";
  const builderListing = await readRepository.findBuilderListingDetails(id);
  const isBuilderListing = Boolean(builderListing);

  const [cardRow, typeRow, plotDetails, pricingRow, specifications, selections, amenities, variants, floorPlans, project] =
    await Promise.all([
      repository.findCard(property),
      readRepository.findTypeRow(rule.typeTable, id),
      rule.plotDetails ? readRepository.findPlotDetails(id) : null,
      isSale ? readRepository.findSaleDetails(id) : readRepository.findRentDetails(id),
      isBuilderListing ? readRepository.findSpecifications(id) : [],
      readRepository.findSelections(id),
      readRepository.findAmenities(id),
      isBuilderListing ? readRepository.findVariants(id, rule.typeTable) : [],
      readRepository.findFloorPlans(id),
      property.builder_project_id ? readRepository.findProject(property.builder_project_id) : null,
    ]);

  const [cardExtras, [listing], amenityNames, similar, developerStats] = await Promise.all([
    repository.findCardExtras(cardRow.member_ids),
    toListings([cardRow]),
    repository.findAmenityNames(amenities.map(({ amenity_key: key }) => key)),
    findSimilarListings(property, cardRow),
    project && isBuilderListing ? repository.countDeveloperProjects(project) : null,
  ]);
  const media = cardExtras.media;

  return {
    ...mapper.toPropertyDetails({
      property,
      listing,
      project,
      developerStats,
      media,
      amenities,
      amenityNames,
      typeRow,
      plotDetails,
      pricingRow,
      builderListing,
      specifications,
      selections,
      variants,
      floorPlans,
    }),
    similar: similar.listings,
    similarScope: similar.scope,
  };
}

async function findPropertyIdByShortCode(code) {
  const listingNumber = decodeShortCode(code);
  const id = listingNumber ? await repository.findPublishedIdByListingNumber(listingNumber) : null;
  if (!id) {
    throw new AppError("Property not found", 404);
  }

  return id;
}

async function getPropertyDetailsByShortCode(code) {
  return getPropertyDetails(await findPropertyIdByShortCode(code));
}

async function getPropertyShare(id) {
  const property = await repository.findPublishedProperty(id);
  if (!property) {
    throw new AppError("Property not found", 404);
  }

  const card = await repository.findCard(property);
  if (!card) {
    throw new AppError("Property not found", 404);
  }

  const [listing] = await toListings([card]);

  return mapper.toShare(listing, property.description);
}

async function getSearchSuggestions({ q, city }) {
  const options = { text: q, city, limit: SUGGESTIONS_PER_KIND };
  const [projects, builders] = await Promise.all([
    repository.findSuggestedProjects(options),
    repository.findSuggestedBuilders(options),
  ]);

  return { projects, builders };
}

module.exports = {
  searchProperties,
  getPropertyDetails,
  getPropertyDetailsByShortCode,
  getPropertyShare,
  getSearchSuggestions,
};