"use client";

import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import { useLandingUrlCriteria } from "../limelight-projects/useLandingUrlCriteria";
import { TopLocalityCard } from "./TopLocalityCard";
import { TopLocalityCardSkeleton } from "./TopLocalityCardSkeleton";
import { resolveTopLocalitiesScope } from "./topLocalitiesScope";
import { buildLocalitySearchUrl, buildTopLocalitiesHref } from "./topLocalitiesUrl";
import { useTopLocalities } from "./useTopLocalities";

const SECTION_TITLE = "Top Localities";
const SLIDER_LIMIT = 6;
const SKELETON_COUNT = 5;

// Four cards and a fifth of the next one on desktop, fewer on smaller screens
const SLIDE_CLASS_NAME =
  "w-[72%] sm:w-[calc((100%-1rem)/2.2)] md:w-[calc((100%-2rem)/3.2)] lg:w-[calc((100%-4rem)/4.2)]";

export function TopLocalitiesSection() {
  const criteria = useLandingUrlCriteria();
  const city = criteria?.cityName ?? ALL_INDIA_LABEL;
  const scope = useMemo(() => (criteria ? resolveTopLocalitiesScope(criteria) : null), [criteria]);
  const { localities, isLoading } = useTopLocalities(city, SLIDER_LIMIT, scope);
  const [hasOverflow, setHasOverflow] = useState(false);

  if (!scope || (!isLoading && localities.length === 0)) return null;

  return (
    <section aria-label={SECTION_TITLE} className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 px-2">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <MapPin className="h-5 w-5" />
            </span>
            {SECTION_TITLE}
          </h2>
          {!isLoading && hasOverflow && (
            <Link
              href={buildTopLocalitiesHref(city, scope)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg text-sm font-semibold text-sky-600 transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:text-[16px]"
            >
              View All
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </header>

        <div className="mt-3" aria-busy={isLoading}>
          {isLoading ? (
            <ProjectSlider label={`${SECTION_TITLE} loading`} slideClassName={SLIDE_CLASS_NAME}>
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <TopLocalityCardSkeleton key={index} />
              ))}
            </ProjectSlider>
          ) : (
            <ProjectSlider
              label={SECTION_TITLE}
              slideClassName={SLIDE_CLASS_NAME}
              onOverflowChange={setHasOverflow}
            >
              {localities.map((locality) => (
                <TopLocalityCard
                  key={locality.locality}
                  locality={locality}
                  href={buildLocalitySearchUrl(locality.locality, city, scope)}
                />
              ))}
            </ProjectSlider>
          )}
        </div>
      </div>
    </section>
  );
}
