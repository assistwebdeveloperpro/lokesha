"use client";

import { fetchAllPgTopOwners } from "@/services/pgTopOwners.service";
import { usePgLandingListings } from "../pg-landing/usePgLandingListings";

export const usePgTopOwners = () => usePgLandingListings(fetchAllPgTopOwners, "top PG owners");
