"use client";

import { fetchAllPgRecentlyAdded } from "@/services/pgRecentlyAdded.service";
import { usePgLandingListings } from "../pg-landing/usePgLandingListings";

export const usePgRecentlyAdded = () => usePgLandingListings(fetchAllPgRecentlyAdded, "recently added PGs");
