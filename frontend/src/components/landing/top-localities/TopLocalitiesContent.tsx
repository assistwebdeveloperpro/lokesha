"use client";

import { ChevronRight, MapPin } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import CustomDropdown from "@/components/shared/CustomDropdown";
import {
  ALL_INDIA_LABEL,
  DEFAULT_SELECTED_CITY,
} from "@/components/shared/layout/city-selector/citySelector.shared";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import { TopLocalitiesBanner } from "./TopLocalitiesBanner";
import { TopLocalityCard } from "../home/top-localities/TopLocalityCard";
import { TopLocalityCardSkeleton } from "../home/top-localities/TopLocalityCardSkeleton";
import { DEFAULT_TOP_LOCALITIES_SCOPE } from "../home/top-localities/topLocalitiesScope";
import {
  buildLocalitySearchUrl,
  buildTopLocalitiesHref,
} from "../home/top-localities/topLocalitiesUrl";
import { useTopLocalities } from "../home/top-localities/useTopLocalities";
import type { TopLocalitiesScope } from "@/services/landing/topLocalities.service";
import { getSameStateCityOptions, resolveCityName } from "../limelight-projects/limelightCities";

const TITLE = "Top Localities";
const CONTAINER = "mx-auto w-full max-w-360 px-3 sm:px-6 lg:px-8";
const GRID = "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
const SKELETON_COUNT = 8;

function TopLocalitiesBreadcrumbs({ city }: { city: string }) {
  return (
    <nav aria-label="Breadcrumb" className="pb-2 pt-4 sm:pt-6">
      <ol className="flex flex-wrap items-center gap-1 text-xs text-slate-600 sm:text-sm">
        <li className="inline-flex items-center gap-1">
          <Link href="/" className="font-medium text-slate-500 hover:text-sky-700 hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
        </li>
        <li aria-current="page" className="font-medium text-sky-600">
          {TITLE} in {city}
        </li>
      </ol>
    </nav>
  );
}

const LISTING_TYPE_LABEL: Record<TopLocalitiesScope["listingType"], string> = {
  sale: "for sale",
  "rent-lease": "for rent",
};

function TopLocalitiesEmptyState({ city, scope }: { city: string; scope: TopLocalitiesScope }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-500" aria-hidden>
        <MapPin className="h-6 w-6" />
      </span>
      <p className="text-sm font-medium text-slate-700 sm:text-base">
        No localities with listed properties {LISTING_TYPE_LABEL[scope.listingType]} in {city} right now
      </p>
      <p className="text-sm text-slate-500">Try selecting another city from the dropdown above.</p>
    </div>
  );
}

function TopLocalitiesResults({
  city,
  scope,
  onCityChange,
}: {
  city: string;
  scope: TopLocalitiesScope;
  onCityChange: (city: string) => void;
}) {
  const router = useRouter();
  const { localities, isLoading } = useTopLocalities(city, undefined, scope);
  const cityOptions = useMemo(() => getSameStateCityOptions(city), [city]);

  return (
    <div className="flex w-full flex-col pb-8">
      <TopLocalitiesBanner
        city={city}
        onSearch={(locality) => router.push(buildLocalitySearchUrl(locality, city, scope))}
      />
      <div className={CONTAINER}>
        <TopLocalitiesBreadcrumbs city={city} />
      </div>

      <div className={`${CONTAINER} flex flex-wrap items-center justify-between gap-3 py-4`}>
        <h2 className="section-title flex min-w-0 items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
            aria-hidden
          >
            <MapPin className="h-5 w-5" />
          </span>
          {TITLE} in {city}
        </h2>
        <div className="w-full sm:w-56">
          <CustomDropdown
            id="top-localities-city"
            ariaLabel="Select city"
            variant="boxed"
            searchable
            searchPlaceholder="Search city"
            value={city}
            options={cityOptions}
            onChange={onCityChange}
          />
        </div>
      </div>

      <div className="bg-linear-to-b from-slate-50/90 to-white pb-10 pt-4">
        <div className={CONTAINER} aria-busy={isLoading}>
          {isLoading ? (
            <ul className={GRID} aria-label={`${TITLE} loading`}>
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <li key={index}>
                  <TopLocalityCardSkeleton />
                </li>
              ))}
            </ul>
          ) : localities.length === 0 ? (
            <TopLocalitiesEmptyState city={city} scope={scope} />
          ) : (
            <ul className={GRID} aria-label={TITLE}>
              {localities.map((locality) => (
                <li key={locality.locality}>
                  <TopLocalityCard
                    locality={locality}
                    href={buildLocalitySearchUrl(locality.locality, city, scope)}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

type TopLocalitiesContentProps = {
  city?: string;
  scope?: TopLocalitiesScope;
};

export function TopLocalitiesContent({ city: selectedCity, scope }: TopLocalitiesContentProps) {
  const router = useRouter();
  const headerCity = useHeaderCity();
  const fallbackCity = headerCity === ALL_INDIA_LABEL ? DEFAULT_SELECTED_CITY : headerCity;
  const city = resolveCityName(selectedCity ?? fallbackCity);

  const handleCityChange = (nextCity: string) => {
    router.replace(buildTopLocalitiesHref(nextCity, scope), { scroll: false });
  };

  // Keyed by city so a new city never shows the previous city's localities
  return (
    <TopLocalitiesResults
      key={city}
      city={city}
      scope={scope ?? DEFAULT_TOP_LOCALITIES_SCOPE}
      onCityChange={handleCityChange}
    />
  );
}
