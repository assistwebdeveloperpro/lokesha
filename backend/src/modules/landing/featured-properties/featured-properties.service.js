const repository = require("./featured-properties.repository");
const searchRepository = require("../property-search/property-search.repository");
const mapper = require("../property-search/property-search.mapper");
const { FEATURED_TYPES } = require("./featured-properties.config");

async function listFeatured(featuredType, { page, pageSize, listingType, city }) {
  const { propertyTypes } = FEATURED_TYPES[featuredType];
  const filters = { listingType, city };
  const [total, entries] = await Promise.all([
    repository.countVisibleEntries(featuredType, propertyTypes, filters),
    repository.findVisibleEntries(featuredType, propertyTypes, filters, {
      limit: pageSize,
      offset: (page - 1) * pageSize,
    }),
  ]);

  const cards = await searchRepository.findCardsByPropertyIds(
    entries.map((entry) => entry.property_id),
    propertyTypes
  );
  const cardByProperty = new Map(cards.flatMap((card) => card.member_ids.map((id) => [id, card])));
  const ordered = entries.map((entry) => cardByProperty.get(entry.property_id)).filter(Boolean);
  const extras = await searchRepository.findCardExtras(ordered.flatMap((card) => card.member_ids));

  return { items: ordered.map((card) => mapper.toListing(card, extras)), page, pageSize, total };
}

module.exports = { listFeatured };
