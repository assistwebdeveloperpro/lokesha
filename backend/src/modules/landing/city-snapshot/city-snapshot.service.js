const repository = require("./city-snapshot.repository");

const ONE_CRORE = 10000000;
const FIFTY_LAKHS = 5000000;

// Residential counts homes under 50 lakhs, commercial counts properties under 1 crore
const BUDGET_LIMIT_BY_CATEGORY = {
  residential: FIFTY_LAKHS,
  commercial: ONE_CRORE,
};

async function getCitySnapshot({ city, category }) {
  const row = await repository.findSnapshotCounts({
    city,
    propertyType: category,
    budgetLimit: BUDGET_LIMIT_BY_CATEGORY[category],
  });

  return {
    totalProperties: Number(row?.total ?? 0),
    underBudget: Number(row?.under_budget ?? 0),
    readyToMove: Number(row?.ready_to_move ?? 0),
    underConstruction: Number(row?.under_construction ?? 0),
  };
}

module.exports = { getCitySnapshot };
