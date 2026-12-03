"use client";

import { useEffect, useState } from "react";
import type { PublicSearchListing } from "@/components/landing/property-search/property-list/publicSearchListing.types";
import type { PgListingsFilters } from "@/services/landing/pgListings.service";
import { useLandingUrlCriteria } from "../../limelight-projects/useLandingUrlCriteria";

const PG_CATEGORY_SLUG = "pg-co-living";

type FetchPgListings<T> = (filters: PgListingsFilters, signal: AbortSignal) => Promise<T[]>;
type PgListingsResult<T> = { city: string; listings: T[] };

// Failures only hide the section, so the rest of the landing page is never affected
export function usePgLandingListings<T extends PublicSearchListing = PublicSearchListing>(
  fetchAll: FetchPgListings<T>,
  errorLabel: string,
) {
  const criteria = useLandingUrlCriteria();
  const isVisible = criteria?.category === PG_CATEGORY_SLUG;
  const city = criteria?.cityName ?? "";
  const [result, setResult] = useState<PgListingsResult<T> | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    const controller = new AbortController();

    fetchAll({ city: city || undefined }, controller.signal)
      .then((listings) => setResult({ city, listings }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error(`Unable to load ${errorLabel}`, error);
        setResult({ city, listings: [] });
      });

    return () => controller.abort();
  }, [fetchAll, errorLabel, isVisible, city]);

  const isCurrent = result?.city === city;

  return {
    isVisible,
    cityName: criteria?.cityName,
    listings: isCurrent ? result.listings : [],
    isLoading: isVisible && !isCurrent,
  };
}
