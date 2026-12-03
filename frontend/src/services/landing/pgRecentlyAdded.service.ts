import { fetchAllPgListings, type PgListingsFilters } from "./pgListings.service";

const PG_RECENTLY_ADDED_ENDPOINT = "/pg-recently-added";

export const fetchAllPgRecentlyAdded = (filters?: PgListingsFilters, signal?: AbortSignal) =>
  fetchAllPgListings(PG_RECENTLY_ADDED_ENDPOINT, filters, signal);
