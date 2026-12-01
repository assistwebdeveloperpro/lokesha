const { PRICE_MIN_SQL, PRICE_MAX_SQL } = require("../../../landing/property-search/property-search.filters");
const { LISTED_BY_FILTERS } = require("./recently-added-projects.constants");

const escapeLike = (value) => value.replace(/[\\%_]/g, "\\$&");
const contains = (value) => `%${escapeLike(value)}%`;
const marks = (values) => values.map(() => "?").join(", ");

// One condition per filter, each is met when any published property of the project meets it
function buildConditions({ keyword, city, locality, builder, priceMin, priceMax, possessionStatus, listedBy }) {
  const conditions = [];
  const add = (sql, bindings = []) => conditions.push({ sql, bindings });

  if (keyword) {
    const pattern = contains(keyword);
    add("(bp.project_name ilike ? or bp.developer_name ilike ? or p.listing_number::text ilike ?)", [pattern, pattern, pattern]);
  }
  if (city) add("p.city ilike ?", [contains(city)]);
  if (locality) add("p.locality ilike ?", [contains(locality)]);
  if (builder) add("bp.developer_name ilike ?", [contains(builder)]);
  if (possessionStatus) add("p.construction_status = ?", [possessionStatus]);
  if (listedBy) add(`p.listed_by in (${marks(LISTED_BY_FILTERS[listedBy])})`, LISTED_BY_FILTERS[listedBy]);
  if (priceMin !== undefined) add(`${PRICE_MAX_SQL} >= ?`, [priceMin]);
  if (priceMax !== undefined) add(`${PRICE_MIN_SQL} <= ?`, [priceMax]);

  return conditions;
}

// Keeps the projects that meet every condition, while the rows stay whole for the project totals
function havingAllConditions(query, filters) {
  for (const { sql, bindings } of buildConditions(filters)) {
    query.havingRaw(`bool_or(${sql})`, bindings);
  }
  return query;
}

module.exports = { buildConditions, havingAllConditions };
