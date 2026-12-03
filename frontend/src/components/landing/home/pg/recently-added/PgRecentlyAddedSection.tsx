"use client";

import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import { PgRecentlyAddedCard } from "./PgRecentlyAddedCard";
import { PgRecentlyAddedCardSkeleton } from "./PgRecentlyAddedCardSkeleton";
import { buildPgRecentlyAddedHref, PG_RECENTLY_ADDED_TITLE } from "./pgRecentlyAdded.shared";
import { usePgRecentlyAdded } from "./usePgRecentlyAdded";

const SKELETON_COUNT = 4;

const SLIDE_CLASS_NAME =
  "w-[85%] sm:w-[calc((100%-1rem)/1.6)] md:w-[calc((100%-1rem)/2.2)] lg:w-[calc((100%-3rem)/3.2)]";

export function PgRecentlyAddedSection() {
  const { isVisible, cityName, listings, isLoading } = usePgRecentlyAdded();
  const [hasOverflow, setHasOverflow] = useState(false);

  if (!isVisible || (!isLoading && listings.length === 0)) return null;

  return (
    <section aria-label={PG_RECENTLY_ADDED_TITLE} className="w-full">
      <div className="mx-auto w-full max-w-360 px-4 pt-10 pb-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 px-2">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <Clock className="h-5 w-5" />
            </span>
            {PG_RECENTLY_ADDED_TITLE}
          </h2>
          {!isLoading && hasOverflow && (
            <Link
              href={buildPgRecentlyAddedHref(cityName)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg text-sm font-semibold text-sky-600 transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:text-[16px]"
            >
              View All
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </header>

        <div className="mt-3" aria-busy={isLoading}>
          {isLoading ? (
            <ProjectSlider label={`${PG_RECENTLY_ADDED_TITLE} loading`} slideClassName={SLIDE_CLASS_NAME}>
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <PgRecentlyAddedCardSkeleton key={index} />
              ))}
            </ProjectSlider>
          ) : (
            <ProjectSlider
              label={PG_RECENTLY_ADDED_TITLE}
              slideClassName={SLIDE_CLASS_NAME}
              onOverflowChange={setHasOverflow}
            >
              {listings.map((listing, index) => (
                <PgRecentlyAddedCard key={listing.id} listing={listing} isPriority={index === 0} />
              ))}
            </ProjectSlider>
          )}
        </div>
      </div>
    </section>
  );
}
