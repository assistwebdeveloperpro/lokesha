"use client";

import { useEffect, useState } from "react";
import {
  fetchAllLimelightProjects,
  type LimelightProject,
  type LimelightProjectsFilters,
} from "@/services/landing/limelightProjects.service";
import type { LandingCategory } from "@/lib/property-search-url/landingUrl.config";
import { useLandingUrlCriteria } from "./useLandingUrlCriteria";

type LimelightResult = {
  key: string;
  projects: LimelightProject[];
};

// Selected projects are only shown for residential and commercial properties on sale
const LIMELIGHT_LISTING_TYPE = "sale";
const CATEGORY_BY_SLUG: Record<string, LandingCategory> = {
  "residential-real-estate": "residential",
  "commercial-real-estate": "commercial",
};

type FetchAllProjects = (
  filters: LimelightProjectsFilters,
  signal: AbortSignal,
) => Promise<LimelightProject[]>;

export const useLimelightProjects = () => useSelectedProjects(fetchAllLimelightProjects);

// Failures only hide the section, so the rest of the landing page is never affected
// A section limited to one category stays hidden, and never requests anything, for the other one
export function useSelectedProjects(fetchAll: FetchAllProjects, onlyCategory?: LandingCategory) {
  const criteria = useLandingUrlCriteria();
  const category = criteria ? CATEGORY_BY_SLUG[criteria.category] : undefined;
  const isCategoryShown = Boolean(category) && (!onlyCategory || category === onlyCategory);
  const isVisible = isCategoryShown && criteria?.transaction === "property-for-sale";
  const city = criteria?.cityName;
  const requestKey = `${LIMELIGHT_LISTING_TYPE}:${category ?? ""}:${city ?? ""}`;
  const [result, setResult] = useState<LimelightResult | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    const controller = new AbortController();

    fetchAll({ listingType: LIMELIGHT_LISTING_TYPE, category, city }, controller.signal)
      .then((projects) => setResult({ key: requestKey, projects }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load landing projects", error);
        setResult({ key: requestKey, projects: [] });
      });

    return () => controller.abort();
  }, [fetchAll, isVisible, category, city, requestKey]);

  const isCurrent = result?.key === requestKey;
  const filters: LimelightProjectsFilters = {
    listingType: LIMELIGHT_LISTING_TYPE,
    category,
    city,
  };

  return {
    isVisible,
    projects: isCurrent ? result.projects : [],
    isLoading: isVisible && !isCurrent,
    filters,
  };
}
