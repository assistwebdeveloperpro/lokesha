"use client";

import { useEffect, useState } from "react";
import type { PublicSearchListing } from "@/components/landing/property-search/property-list/publicSearchListing.types";
import { fetchAllPgRecentlyAdded } from "@/services/pgRecentlyAdded.service";
import { useLandingUrlCriteria } from "../limelight-projects/useLandingUrlCriteria";

const PG_CATEGORY_SLUG = "pg-co-living";

type PgRecentlyAddedResult = { city: string; listings: PublicSearchListing[] };

export function usePgRecentlyAdded() {
  const criteria = useLandingUrlCriteria();
  const isVisible = criteria?.category === PG_CATEGORY_SLUG;
  const city = criteria?.cityName ?? "";
  const [result, setResult] = useState<PgRecentlyAddedResult | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    const controller = new AbortController();

    fetchAllPgRecentlyAdded({ city: city || undefined }, controller.signal)
      .then((listings) => setResult({ city, listings }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load recently added PGs", error);
        setResult({ city, listings: [] });
      });

    return () => controller.abort();
  }, [isVisible, city]);

  const isCurrent = result?.city === city;

  return {
    isVisible,
    cityName: criteria?.cityName,
    listings: isCurrent ? result.listings : [],
    isLoading: isVisible && !isCurrent,
  };
}
