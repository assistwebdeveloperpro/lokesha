"use client";

import { ChevronDown, ChevronUp, ListChecks } from "lucide-react";
import { useMemo, useState } from "react";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import type { TopLocalitiesCountScope, TopLocalitiesScope } from "@/services/landing/topLocalities.service";
import { useLandingUrlCriteria } from "../limelight-projects/useLandingUrlCriteria";
import { useTopLocalities } from "../top-localities/useTopLocalities";
import { PropertyOptionsColumn } from "./PropertyOptionsColumn";
import { PropertyOptionsSkeleton } from "./PropertyOptionsSkeleton";
import { SLIDE_COLUMN_CLASS_NAME } from "./propertyOptionsSlider.shared";
import { PG_FOOD_AVAILABLE_OPTIONS } from "../pg/type-cards/pgTypeCategories";
import {
  buildCommercialOptionsColumns,
  buildPgOptionsColumns,
  buildPlotLandOptionsColumns,
  buildPropertyOptionsColumns,
  getOptionsTitle,
} from "./propertyOptionsContent";

const COLLAPSED_LIMIT = 5;

const COMMERCIAL_SCOPE: TopLocalitiesScope = { category: "commercial", listingType: "sale" };
const OFFICE_SCOPE: TopLocalitiesScope = { ...COMMERCIAL_SCOPE, subType: "office" };
const SHOP_SCOPE: TopLocalitiesScope = { ...COMMERCIAL_SCOPE, subType: "shop" };
const SHOWROOM_SCOPE: TopLocalitiesScope = { ...COMMERCIAL_SCOPE, subType: "showroom" };

const PLOT_SCOPE: TopLocalitiesCountScope = { category: "plot", listingType: "sale" };
const COMMERCIAL_PLOT_SCOPE: TopLocalitiesScope = { category: "plot-land", listingType: "sale", subType: "commercial-plot" };
const RESIDENTIAL_LAND_SCOPE: TopLocalitiesScope = { category: "plot-land", listingType: "sale", subType: "residential-land" };
const AGRICULTURE_LAND_SCOPE: TopLocalitiesScope = { category: "plot-land", listingType: "sale", subType: "agriculture-land" };

const PG_FOOD_SCOPE: TopLocalitiesScope = {
  category: "pg-co-living",
  listingType: "rent-lease",
  foods: PG_FOOD_AVAILABLE_OPTIONS,
};
const BOYS_PG_SCOPE: TopLocalitiesScope = { ...PG_FOOD_SCOPE, gender: "male" };
const GIRLS_PG_SCOPE: TopLocalitiesScope = { ...PG_FOOD_SCOPE, gender: "female" };

export function PropertyOptionsSection() {
  const city = useHeaderCity();
  const criteria = useLandingUrlCriteria();
  const isCommercial = criteria?.category === "commercial-real-estate";
  const isPg = criteria?.category === "pg-co-living";
  const isPlotLand = criteria?.category === "plot-land";
  const residential = useTopLocalities(city, undefined, isCommercial || isPg || isPlotLand ? null : undefined);
  const commercialPlot = useTopLocalities(city, undefined, isPlotLand ? COMMERCIAL_PLOT_SCOPE : null);
  const plot = useTopLocalities(city, undefined, isPlotLand ? PLOT_SCOPE : null);
  const residentialLand = useTopLocalities(city, undefined, isPlotLand ? RESIDENTIAL_LAND_SCOPE : null);
  const agricultureLand = useTopLocalities(city, undefined, isPlotLand ? AGRICULTURE_LAND_SCOPE : null);
  const boysPg = useTopLocalities(city, undefined, isPg ? BOYS_PG_SCOPE : null);
  const girlsPg = useTopLocalities(city, undefined, isPg ? GIRLS_PG_SCOPE : null);
  const commercial = useTopLocalities(city, undefined, isCommercial ? COMMERCIAL_SCOPE : null);
  const office = useTopLocalities(city, undefined, isCommercial ? OFFICE_SCOPE : null);
  const shop = useTopLocalities(city, undefined, isCommercial ? SHOP_SCOPE : null);
  const showroom = useTopLocalities(city, undefined, isCommercial ? SHOWROOM_SCOPE : null);
  const [expandedCity, setExpandedCity] = useState<string | null>(null);
  const title = getOptionsTitle(city);

  const isLoading = isCommercial
    ? commercial.isLoading || office.isLoading || shop.isLoading || showroom.isLoading
    : isPg
      ? boysPg.isLoading || girlsPg.isLoading
      : isPlotLand
        ? commercialPlot.isLoading || plot.isLoading || residentialLand.isLoading || agricultureLand.isLoading
        : residential.isLoading;

  const columns = useMemo(() => {
    if (isCommercial) {
      return buildCommercialOptionsColumns(city, {
        all: commercial.localities,
        office: office.localities,
        shop: shop.localities,
        showroom: showroom.localities,
      });
    }
    if (isPg) {
      return buildPgOptionsColumns(city, { boysWithFood: boysPg.localities, girlsWithFood: girlsPg.localities });
    }
    if (isPlotLand) {
      return buildPlotLandOptionsColumns(city, {
        commercialPlot: commercialPlot.localities,
        plot: plot.localities,
        residentialLand: residentialLand.localities,
        agricultureLand: agricultureLand.localities,
      });
    }
    return buildPropertyOptionsColumns(city, residential.localities);
  }, [
    city,
    isCommercial,
    isPg,
    isPlotLand,
    commercialPlot.localities,
    plot.localities,
    residentialLand.localities,
    agricultureLand.localities,
    boysPg.localities,
    girlsPg.localities,
    residential.localities,
    commercial.localities,
    office.localities,
    shop.localities,
    showroom.localities,
  ]);
  const isExpanded = expandedCity === city;
  const hasMore = columns.some((column) => column.options.length > COLLAPSED_LIMIT);
  const visibleColumns = columns
    .map((column) => ({
      ...column,
      options: isExpanded ? column.options : column.options.slice(0, COLLAPSED_LIMIT),
    }))
    .filter((column) => column.options.length > 0);

  const ToggleIcon = isExpanded ? ChevronUp : ChevronDown;

  return (
    <section aria-label={title} className="group/options w-full">
      <div className="mx-auto w-full max-w-360 px-3 py-6 sm:px-6 lg:px-8">
        <header className="px-2">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <ListChecks className="h-5 w-5" />
            </span>
            {title}
          </h2>
        </header>

        <div className="mt-5 px-2 pb-3" aria-busy={isLoading}>
          {isLoading ? (
            <PropertyOptionsSkeleton isSlide={isCommercial} />
          ) : isCommercial ? (
            <ProjectSlider label={title} slideClassName={SLIDE_COLUMN_CLASS_NAME}>
              {visibleColumns.map(({ id, title: columnTitle, options }) => (
                <PropertyOptionsColumn key={id} title={columnTitle} options={options} isSlide />
              ))}
            </ProjectSlider>
          ) : (
            <div className="flex gap-8 overflow-x-auto overscroll-x-contain scrollbar-none [&::-webkit-scrollbar]:hidden">
              {visibleColumns.map(({ id, title: columnTitle, options }) => (
                <PropertyOptionsColumn key={id} title={columnTitle} options={options} />
              ))}
            </div>
          )}

          {!isLoading && hasMore && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpandedCity(isExpanded ? null : city)}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-sky-600 ring-1 ring-sky-200 transition hover:bg-sky-50 hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                {isExpanded ? "See Less" : "See More"}
                <ToggleIcon className="h-4 w-4" aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
