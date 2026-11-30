const repository = require("./top-localities.repository");

async function listTopLocalities(filters) {
  const rows = await repository.findLocalityCounts(filters);

  return {
    items: rows
      .map((row) => ({ locality: row.locality, propertyCount: Number(row.property_count) }))
      .filter((item) => item.propertyCount > 0),
  };
}

module.exports = { listTopLocalities };
