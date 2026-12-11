const PG_PROPERTY_TYPE = "pg";

// A PG is an individual listing, so builders are left out
const LISTED_BY_FILTERS = {
  buyer_owner_tenant: ["buyer_owner_tenant"],
  agent: ["agent"],
  lokesha_staff: ["lokesha_staff"],
  admin: ["admin"],
};

const ELIGIBLE_LISTED_BY = Object.values(LISTED_BY_FILTERS).flat();

const DEFAULT_PAGE_SIZE = 12;
const MAX_PAGE_SIZE = 50;
const MAX_PROPERTIES_PER_REQUEST = 100;

module.exports = {
  PG_PROPERTY_TYPE,
  LISTED_BY_FILTERS,
  ELIGIBLE_LISTED_BY,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  MAX_PROPERTIES_PER_REQUEST,
};
