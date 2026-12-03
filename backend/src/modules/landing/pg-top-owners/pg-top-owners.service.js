const repository = require("./pg-top-owners.repository");
const searchRepository = require("../property-search/property-search.repository");
const mapper = require("../property-search/property-search.mapper");

const PG_DB_TYPE = "pg";

async function listPgTopOwners({ page, pageSize, city }) {
  const filters = { city };
  const [total, entries] = await Promise.all([
    repository.countVisibleEntries(filters),
    repository.findVisibleEntries(filters, { limit: pageSize, offset: (page - 1) * pageSize }),
  ]);

  const cards = await searchRepository.findCardsByPropertyIds(
    entries.map((entry) => entry.property_id),
    PG_DB_TYPE
  );
  const cardByProperty = new Map(cards.flatMap((card) => card.member_ids.map((id) => [id, card])));
  const ordered = entries.filter((entry) => cardByProperty.has(entry.property_id));
  const extras = await searchRepository.findCardExtras(
    ordered.flatMap((entry) => cardByProperty.get(entry.property_id).member_ids)
  );

  const items = ordered.map((entry) => ({
    ...mapper.toListing(cardByProperty.get(entry.property_id), extras),
    totalPg: Math.max(Number(entry.total_pg), 1),
  }));

  return { items, page, pageSize, total };
}

module.exports = { listPgTopOwners };
