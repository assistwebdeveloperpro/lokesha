"use client";

import { fetchAllPgFeatured } from "@/services/pgFeatured.service";
import { usePgLandingListings } from "../pg-landing/usePgLandingListings";

export const usePgFeatured = () => usePgLandingListings(fetchAllPgFeatured, "featured PGs");
