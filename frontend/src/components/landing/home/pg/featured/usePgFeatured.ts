"use client";

import { fetchAllPgFeatured } from "@/services/landing/pgFeatured.service";
import { usePgLandingListings } from "../landing/usePgLandingListings";

export const usePgFeatured = () => usePgLandingListings(fetchAllPgFeatured, "featured PGs");
