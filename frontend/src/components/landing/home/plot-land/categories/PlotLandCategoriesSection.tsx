"use client";

import { LandPlot } from "lucide-react";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { ResidentialCategoryCard } from "../../residential-properties/ResidentialCategoryCard";
import { buildPlotLandCategoryCriteria } from "./plotLandCategories";
import { PlotLandCategoryCardSkeleton } from "./PlotLandCategoryCardSkeleton";
import { usePlotLandCategories } from "./usePlotLandCategories";

const SECTION_TITLE = "Plots & Lands";
const SKELETON_COUNT = 4;

// Same card size as the commercial properties section
const SLIDE_CLASS_NAME =
  "w-[72%] sm:w-[calc((100%-1rem)/2.2)] md:w-[calc((100%-2rem)/3.2)] lg:w-[calc((100%-3rem)/4)]";

export function PlotLandCategoriesSection() {
  const { isVisible, transaction, cityName, categories, isLoading } = usePlotLandCategories();

  if (!isVisible || (!isLoading && categories.length === 0)) return null;

  return (
    <section aria-label={SECTION_TITLE} className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 py-6 sm:px-6 lg:px-8">
        <header className="px-2">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <LandPlot className="h-5 w-5" />
            </span>
            {SECTION_TITLE}
          </h2>
        </header>

        <div className="mt-3" aria-busy={isLoading}>
          {isLoading ? (
            <ProjectSlider label={`${SECTION_TITLE} loading`} slideClassName={SLIDE_CLASS_NAME}>
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <PlotLandCategoryCardSkeleton key={index} />
              ))}
            </ProjectSlider>
          ) : (
            <ProjectSlider label={SECTION_TITLE} slideClassName={SLIDE_CLASS_NAME}>
              {categories.map((category) => (
                <ResidentialCategoryCard
                  key={category.id}
                  category={category}
                  href={buildSearchUrl(buildPlotLandCategoryCriteria(category, transaction, cityName))}
                />
              ))}
            </ProjectSlider>
          )}
        </div>
      </div>
    </section>
  );
}
