"use client";

import { useEffect, useState } from "react";
import type { PublicSearchListing } from "@/components/landing/property-search/property-list/publicSearchListing.types";
import { fetchAllPlotLandRecentlyAdded } from "@/services/landing/plotLandRecentlyAdded.service";
import type { PgListingsFilters } from "@/services/landing/pgListings.service";
import { useLandingUrlCriteria } from "../../limelight-projects/useLandingUrlCriteria";

const PLOT_LAND_CATEGORY_SLUG = "plot-land";

type PlotLandResult = { key: string; listings: PublicSearchListing[] };

// Failures only hide the section, so the rest of the landing page is never affected
export function usePlotLandRecentlyAdded() {
  const criteria = useLandingUrlCriteria();
  const isVisible = criteria?.category === PLOT_LAND_CATEGORY_SLUG;
  const city = criteria?.cityName ?? "";
  const listingType: PgListingsFilters["listingType"] =
    criteria?.transaction === "property-for-rent" ? "rent-lease" : "sale";
  const requestKey = `${listingType}:${city}`;
  const [result, setResult] = useState<PlotLandResult | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    const controller = new AbortController();

    fetchAllPlotLandRecentlyAdded({ listingType, city: city || undefined }, controller.signal)
      .then((listings) => setResult({ key: requestKey, listings }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load recently added plots and lands", error);
        setResult({ key: requestKey, listings: [] });
      });

    return () => controller.abort();
  }, [isVisible, listingType, city, requestKey]);

  const isCurrent = result?.key === requestKey;

  return {
    isVisible,
    listings: isCurrent ? result.listings : [],
    isLoading: isVisible && !isCurrent,
  };
}
