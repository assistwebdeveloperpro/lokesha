"use client";

import { BarChart3 } from "lucide-react";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import { CitySnapshotDescription } from "./CitySnapshotDescription";
import { CitySnapshotStatCard } from "./CitySnapshotStatCard";
import { CitySnapshotStatCardSkeleton } from "./CitySnapshotStatCardSkeleton";
import { buildSnapshotSearchUrl } from "./citySnapshotUrl";
import { getCityDescription, getSnapshotTitle } from "./citySnapshotContent";
import { useCitySnapshot } from "./useCitySnapshot";
import type { CitySnapshot, CitySnapshotCategory } from "@/services/landing/citySnapshot.service";

const STAT_SKELETON_COUNT = 4;

const STATS_BY_CATEGORY: Record<CitySnapshotCategory, { key: keyof CitySnapshot; label: string }[]> = {
  residential: [
    { key: "totalProperties", label: "Residential Properties Available" },
    { key: "underBudget", label: "Flats Under ₹50 Lakhs" },
    { key: "readyToMove", label: "Ready-to-Move-in Homes" },
    { key: "underConstruction", label: "Under-Construction Projects" },
  ],
  commercial: [
    { key: "totalProperties", label: "Commercial Properties Available" },
    { key: "underBudget", label: "Properties Under ₹1 Crore" },
    { key: "readyToMove", label: "Ready-to-Move Properties" },
    { key: "underConstruction", label: "Under-Construction Projects" },
  ],
};

const GRID_CLASS_NAME = "grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4";

export function CitySnapshotSection() {
  const city = useHeaderCity();
  const { isHidden, category, snapshot, isLoading } = useCitySnapshot(city);
  const title = getSnapshotTitle(city);

  if (isHidden) return null;

  return (
    <section aria-label={title} className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 py-6 sm:px-6 lg:px-8">
        <header className="px-2 mt-4 sm:mt-4 sm:pt-4">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <BarChart3 className="h-5 w-5" />
            </span>
            {title}
          </h2>
        </header>

        <div className="mt-7 px-2 pb-3">
          {isLoading ? (
            <div className={GRID_CLASS_NAME} aria-busy>
              {Array.from({ length: STAT_SKELETON_COUNT }, (_, index) => (
                <CitySnapshotStatCardSkeleton key={index} />
              ))}
            </div>
          ) : (
            snapshot && (
              <div className={GRID_CLASS_NAME}>
                {STATS_BY_CATEGORY[category].map(({ key, label }) => (
                  <CitySnapshotStatCard
                    key={key}
                    value={snapshot[key]}
                    label={label}
                    href={buildSnapshotSearchUrl(key, category, city)}
                  />
                ))}
              </div>
            )
          )}

          <CitySnapshotDescription key={city} paragraphs={getCityDescription(city)} />
        </div>
      </div>
    </section>
  );
}
