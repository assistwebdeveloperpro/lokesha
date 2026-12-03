"use client";

import { Building2, Info } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { toSearchApiQuery } from "@/lib/property-search-url/toSearchApiQuery";
import { searchProperties } from "@/services/landing/propertySearch.service";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import { useLandingUrlCriteria } from "../limelight-projects/useLandingUrlCriteria";
import { ResidentialCategoryCard } from "../residential-properties/ResidentialCategoryCard";
import {
  COMMERCIAL_CATEGORIES,
  buildCommercialCategoryCriteria,
  type CommercialCategory,
} from "./commercialCategories";

const SECTION_TITLE = "Commercial Properties";
const COMMERCIAL_URL_CATEGORY = "commercial-real-estate";
const SALE_TRANSACTION = "property-for-sale";

const SLIDE_CLASS_NAME =
  "w-[72%] sm:w-[calc((100%-1rem)/2.2)] md:w-[calc((100%-2rem)/3.2)] lg:w-[calc((100%-3rem)/4)]";

export function CommercialPropertiesSection() {
  const router = useRouter();
  const city = useHeaderCity();
  const criteria = useLandingUrlCriteria();
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [unavailableMessage, setUnavailableMessage] = useState<string | null>(null);

  const handleSelect =
    (category: CommercialCategory) => async (event: MouseEvent<HTMLAnchorElement>) => {
      // Let modified clicks open the link in a new tab as usual
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      if (checkingId) return;

      const categoryCriteria = buildCommercialCategoryCriteria(category, city);
      const href = buildSearchUrl(categoryCriteria);
      setUnavailableMessage(null);
      setCheckingId(category.id);

      try {
        const { total } = await searchProperties(toSearchApiQuery(categoryCriteria));
        if (total === 0) {
          setUnavailableMessage(
            `${category.title} are not available in ${city} right now. Please try another category or city.`,
          );
          return;
        }
      } catch {
        // The results page reports its own errors, so let the user continue
      } finally {
        setCheckingId(null);
      }

      router.push(href);
    };

  if (criteria?.category !== COMMERCIAL_URL_CATEGORY || criteria.transaction !== SALE_TRANSACTION) {
    return null;
  }

  return (
    <section aria-label={SECTION_TITLE} className="w-full">
      <div className="mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:px-8">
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
            {COMMERCIAL_CATEGORIES.map((category) => (
              <ResidentialCategoryCard
                key={category.id}
                category={category}
                href={buildSearchUrl(buildCommercialCategoryCriteria(category, city))}
                isChecking={checkingId === category.id}
                onSelect={handleSelect(category)}
              />
            ))}
          </ProjectSlider>
        </div>

        {unavailableMessage && (
          <p
            role="status"
            className="mx-2 mt-1 flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 ring-1 ring-amber-200"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            {unavailableMessage}
          </p>
        )}
      </div>
    </section>
  );
}
