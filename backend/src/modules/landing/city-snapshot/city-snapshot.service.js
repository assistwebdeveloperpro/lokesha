const repository = require("./city-snapshot.repository");

const FIFTY_LAKHS = 5000000;

async function getCitySnapshot({ city }) {
  const row = await repository.findSnapshotCounts({ city, budgetLimit: FIFTY_LAKHS });

  return {
    totalProperties: Number(row?.total ?? 0),
    underFiftyLakhs: Number(row?.under_budget ?? 0),
    readyToMove: Number(row?.ready_to_move ?? 0),
    underConstruction: Number(row?.under_construction ?? 0),
  };
}

module.exports = { getCitySnapshot };
