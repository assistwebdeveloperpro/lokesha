"use client";

import { Star } from "lucide-react";
import { ProjectSlider } from "@/components/shared/ui/ProjectSlider";
import { FeaturedCard } from "../../featured-projects/FeaturedCard";
import { FeaturedCardSkeleton } from "../../featured-projects/FeaturedCardSkeleton";
import { usePlotLandFeatured } from "./usePlotLandFeatured";

const SKELETON_COUNT = 3;
const SECTION_TITLE = "Featured Projects";

// Two cards and a fifth of the third on desktop, fewer and wider cards below that
const SLIDE_CLASS_NAME = "w-[85%] md:w-[calc((100%-1rem)/1.5)] lg:w-[calc((100%-2rem)/2.2)]";

export function PlotLandFeaturedSection() {
  const { isVisible, listings, isLoading } = usePlotLandFeatured();

  if (!isVisible || (!isLoading && listings.length === 0)) return null;

  return (
    <section aria-label={SECTION_TITLE} className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 px-2">
          <h2 className="section-title flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500"
              aria-hidden
            >
              <Star className="h-5 w-5" />
            </span>
            {SECTION_TITLE}
          </h2>
        </header>

        <div className="mt-3" aria-busy={isLoading}>
          {isLoading ? (
            <ProjectSlider label={`${SECTION_TITLE} loading`} slideClassName={SLIDE_CLASS_NAME}>
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <FeaturedCardSkeleton key={index} />
              ))}
            </ProjectSlider>
          ) : (
            <ProjectSlider label={`${SECTION_TITLE} plots and lands`} slideClassName={SLIDE_CLASS_NAME}>
              {listings.map((listing, index) => (
                <FeaturedCard key={listing.id} project={listing} isPriority={index === 0} />
              ))}
            </ProjectSlider>
          )}
        </div>
      </div>
    </section>
  );
}
