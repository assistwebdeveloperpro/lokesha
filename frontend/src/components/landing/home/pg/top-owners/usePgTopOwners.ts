"use client";

import { fetchAllPgTopOwners } from "@/services/landing/pgTopOwners.service";
import { usePgLandingListings } from "../landing/usePgLandingListings";

export const usePgTopOwners = () => usePgLandingListings(fetchAllPgTopOwners, "top PG owners");
