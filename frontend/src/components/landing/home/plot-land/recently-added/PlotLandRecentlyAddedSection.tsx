"use client";

import { Clock } from "lucide-react";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import { RecentlyAddedCard } from "../../recently-added-projects/RecentlyAddedCard";
import { RecentlyAddedCardSkeleton } from "../../recently-added-projects/RecentlyAddedCardSkeleton";
import { usePlotLandRecentlyAdded } from "./usePlotLandRecentlyAdded";

const SKELETON_COUNT = 4;
const SECTION_TITLE = "Recently Added";

// One card on mobile, two and a fifth of the third on tablet, three and a fifth of the fourth on desktop
const SLIDE_CLASS_NAME =
  "w-[85%] sm:w-[calc((100%-1rem)/1.6)] md:w-[calc((100%-1rem)/2.2)] lg:w-[calc((100%-3rem)/3.2)]";

export function PlotLandRecentlyAddedSection() {
  const { isVisible, listings, isLoading } = usePlotLandRecentlyAdded();

  if (!isVisible || (!isLoading && listings.length === 0)) return null;

  return (
    <section aria-label={SECTION_TITLE} className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 pt-10 pb-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 px-2">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <Clock className="h-5 w-5" />
            </span>
            {SECTION_TITLE}
          </h2>
        </header>

        <div className="mt-3" aria-busy={isLoading}>
          {isLoading ? (
            <ProjectSlider label={`${SECTION_TITLE} loading`} slideClassName={SLIDE_CLASS_NAME}>
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <RecentlyAddedCardSkeleton key={index} />
              ))}
            </ProjectSlider>
          ) : (
            <ProjectSlider label={`${SECTION_TITLE} plots and lands`} slideClassName={SLIDE_CLASS_NAME}>
              {listings.map((listing, index) => (
                <RecentlyAddedCard key={listing.id} project={listing} isPriority={index === 0} />
              ))}
            </ProjectSlider>
          )}
        </div>
      </div>
    </section>
  );
}
