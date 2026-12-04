import { fetchAllPgListings, type PgListingsFilters } from "./pgListings.service";

const PLOT_LAND_RECENTLY_ADDED_ENDPOINT = "/plot-land-recently-added";

export const fetchAllPlotLandRecentlyAdded = (filters?: PgListingsFilters, signal?: AbortSignal) =>
  fetchAllPgListings(PLOT_LAND_RECENTLY_ADDED_ENDPOINT, filters, signal);
