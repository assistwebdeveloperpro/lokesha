"use client";

import { Building2 } from "lucide-react";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import { useLandingUrlCriteria } from "../limelight-projects/useLandingUrlCriteria";
import { ResidentialCategoryCard } from "../residential-properties/ResidentialCategoryCard";
import { useCategoryPropertyCounts } from "../residential-properties/useCategoryPropertyCounts";
import { COMMERCIAL_CATEGORIES, buildCommercialCategoryCriteria } from "./commercialCategories";

const SECTION_TITLE = "Commercial Properties";
const COMMERCIAL_URL_CATEGORY = "commercial-real-estate";
const SALE_TRANSACTION = "property-for-sale";

const SLIDE_CLASS_NAME =
  "w-[72%] sm:w-[calc((100%-1rem)/2.2)] md:w-[calc((100%-2rem)/3.2)] lg:w-[calc((100%-3rem)/4)]";

export function CommercialPropertiesSection() {
  const city = useHeaderCity();
  const criteria = useLandingUrlCriteria();
  const isVisible =
    criteria?.category === COMMERCIAL_URL_CATEGORY && criteria.transaction === SALE_TRANSACTION;
  const counts = useCategoryPropertyCounts(
    COMMERCIAL_CATEGORIES,
    buildCommercialCategoryCriteria,
    city,
    isVisible,
  );

  if (!isVisible || !counts) return null;

  const availableCategories = COMMERCIAL_CATEGORIES.filter((category) => counts[category.id] > 0);
  if (availableCategories.length === 0) return null;

  return (
    <section aria-label={SECTION_TITLE} className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 py-6 sm:px-6 lg:px-8">
        <header className="px-2">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <Building2 className="h-5 w-5" />
            </span>
            {SECTION_TITLE}
          </h2>
        </header>

        <div className="mt-3">
          <ProjectSlider label={SECTION_TITLE} slideClassName={SLIDE_CLASS_NAME}>
            {availableCategories.map((category) => (
              <ResidentialCategoryCard
                key={category.id}
                category={category}
                href={buildSearchUrl(buildCommercialCategoryCriteria(category, city))}
              />
            ))}
          </ProjectSlider>
        </div>
      </div>
    </section>
  );
}
