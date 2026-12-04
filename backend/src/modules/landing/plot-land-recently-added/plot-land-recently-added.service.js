const repository = require("./plot-land-recently-added.repository");
const searchRepository = require("../property-search/property-search.repository");
const mapper = require("../property-search/property-search.mapper");

async function listPlotLandRecentlyAdded({ page, pageSize, listingType, city }) {
  const filters = { listingType, city };
  const [total, entries] = await Promise.all([
    repository.countVisibleEntries(filters),
    repository.findVisibleEntries(filters, { limit: pageSize, offset: (page - 1) * pageSize }),
  ]);

  const cards = await searchRepository.findCardsByPropertyIds(
    entries.map((entry) => entry.property_id),
    repository.PLOT_LAND_PROPERTY_TYPES
  );
  const cardByProperty = new Map(cards.flatMap((card) => card.member_ids.map((id) => [id, card])));
  const ordered = entries.map((entry) => cardByProperty.get(entry.property_id)).filter(Boolean);
  const extras = await searchRepository.findCardExtras(ordered.flatMap((card) => card.member_ids));

  return { items: ordered.map((card) => mapper.toListing(card, extras)), page, pageSize, total };
}

module.exports = { listPlotLandRecentlyAdded };
