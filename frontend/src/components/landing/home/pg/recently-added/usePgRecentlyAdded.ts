"use client";

import { fetchAllPgRecentlyAdded } from "@/services/landing/pgRecentlyAdded.service";
import { usePgLandingListings } from "../landing/usePgLandingListings";

export const usePgRecentlyAdded = () => usePgLandingListings(fetchAllPgRecentlyAdded, "recently added PGs");
