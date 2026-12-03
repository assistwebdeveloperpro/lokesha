import type { PublicSearchListing } from "@/components/landing/property-search/property-list/publicSearchListing.types";
import { fetchAllPgListings, type PgListingsFilters } from "./pgListings.service";

const PG_TOP_OWNERS_ENDPOINT = "/pg-top-owners";

// A PG that stands for its owner, with how many PGs the owner has listed
export type PgTopOwnerListing = PublicSearchListing & { totalPg: number };

export const fetchAllPgTopOwners = (filters?: PgListingsFilters, signal?: AbortSignal) =>
  fetchAllPgListings<PgTopOwnerListing>(PG_TOP_OWNERS_ENDPOINT, filters, signal);
