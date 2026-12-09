"use client";

import { ArrowRight, Crown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import { PgTopOwnerCard } from "./PgTopOwnerCard";
import { PgTopOwnerCardSkeleton } from "./PgTopOwnerCardSkeleton";
import { buildPgTopOwnersHref, PG_TOP_OWNERS_TITLE } from "./pgTopOwners.shared";
import { usePgTopOwners } from "./usePgTopOwners";

const SKELETON_COUNT = 4;

// One card on mobile, two and a fifth of the third on tablet, three and a fifth of the fourth on desktop
const SLIDE_CLASS_NAME =
  "w-[85%] sm:w-[calc((100%-1rem)/1.6)] md:w-[calc((100%-1rem)/2.2)] lg:w-[calc((100%-3rem)/3.2)]";

export function PgTopOwnersSection() {
  const { isVisible, cityName, listings, isLoading } = usePgTopOwners();
  const [hasOverflow, setHasOverflow] = useState(false);

  if (!isVisible || (!isLoading && listings.length === 0)) return null;

  return (
    <section aria-label={PG_TOP_OWNERS_TITLE} className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 px-2">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <Crown className="h-5 w-5" />
            </span>
            {PG_TOP_OWNERS_TITLE}
          </h2>
          {!isLoading && hasOverflow && (
            <Link
              href={buildPgTopOwnersHref(cityName)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg text-sm font-semibold text-sky-600 transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:text-[16px]"
            >
              View All
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </header>

        <div className="mt-3" aria-busy={isLoading}>
          {isLoading ? (
            <ProjectSlider label={`${PG_TOP_OWNERS_TITLE} loading`} slideClassName={SLIDE_CLASS_NAME}>
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <PgTopOwnerCardSkeleton key={index} />
              ))}
            </ProjectSlider>
          ) : (
            <ProjectSlider
              label={PG_TOP_OWNERS_TITLE}
              slideClassName={SLIDE_CLASS_NAME}
              onOverflowChange={setHasOverflow}
            >
              {listings.map((listing, index) => (
                <PgTopOwnerCard key={listing.id} listing={listing} isPriority={index === 0} />
              ))}
            </ProjectSlider>
          )}
        </div>
      </div>
    </section>
  );
}
