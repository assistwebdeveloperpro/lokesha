const PLOT_LAND_PROPERTY_TYPES = ["plot", "land"];

// Every role can list a plot or land, the filter value maps to the stored listed_by values
const LISTED_BY_FILTERS = {
  buyer_owner_tenant: ["buyer_owner_tenant"],
  agent: ["agent"],
  builder: ["builder"],
  lokesha_staff: ["lokesha_staff", "admin"],
};

const DEFAULT_PAGE_SIZE = 12;
const MAX_PAGE_SIZE = 50;
const MAX_PROPERTIES_PER_REQUEST = 100;

module.exports = {
  PLOT_LAND_PROPERTY_TYPES,
  LISTED_BY_FILTERS,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  MAX_PROPERTIES_PER_REQUEST,
};
