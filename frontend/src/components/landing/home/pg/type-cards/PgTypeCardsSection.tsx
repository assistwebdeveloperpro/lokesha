"use client";

import { BedDouble } from "lucide-react";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { useLandingUrlCriteria } from "../../limelight-projects/useLandingUrlCriteria";
import { ResidentialCategoryCard } from "../../residential-properties/ResidentialCategoryCard";
import { buildPgCategoryCriteria, PG_TYPE_CATEGORIES } from "./pgTypeCategories";
import { usePgPropertyCounts } from "./usePgPropertyCounts";

const SECTION_TITLE = "PG/Hostel";
const PG_URL_CATEGORY = "pg-co-living";

// Same card size as the commercial properties section
const SLIDE_CLASS_NAME =
  "w-[72%] sm:w-[calc((100%-1rem)/2.2)] md:w-[calc((100%-2rem)/3.2)] lg:w-[calc((100%-3rem)/4)]";

export function PgTypeCardsSection() {
  const criteria = useLandingUrlCriteria();
  const cityName = criteria?.cityName;
  const counts = usePgPropertyCounts(cityName, criteria?.category === PG_URL_CATEGORY);

  if (criteria?.category !== PG_URL_CATEGORY || !counts) return null;

  const availableCategories = PG_TYPE_CATEGORIES.filter((category) => counts[category.id] > 0);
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
              <BedDouble className="h-5 w-5" />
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
                href={buildSearchUrl(buildPgCategoryCriteria(category, cityName))}
                propertyCount={counts[category.id]}
              />
            ))}
          </ProjectSlider>
        </div>
      </div>
    </section>
  );
}
