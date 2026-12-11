const PG_PROPERTY_TYPE = "pg";

// A PG is an individual listing, so builders are left out
const ELIGIBLE_LISTED_BY = ["buyer_owner_tenant", "agent", "lokesha_staff", "admin"];

const DEFAULT_PAGE_SIZE = 12;
const MAX_PAGE_SIZE = 50;
const MAX_PROPERTIES_PER_REQUEST = 100;

module.exports = { PG_PROPERTY_TYPE, ELIGIBLE_LISTED_BY, DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE, MAX_PROPERTIES_PER_REQUEST };
