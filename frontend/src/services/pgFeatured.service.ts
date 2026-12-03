import { fetchAllPgListings, type PgListingsFilters } from "./pgListings.service";

const PG_FEATURED_ENDPOINT = "/pg-featured";

export const fetchAllPgFeatured = (filters?: PgListingsFilters, signal?: AbortSignal) =>
  fetchAllPgListings(PG_FEATURED_ENDPOINT, filters, signal);
