"use client";

import { Building2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { getAssetUrl } from "@/services/apiClient";

type PropertySearchListingImageSliderProps = {
  images: string[];
  alt: string;
};

const ARROW_CLASS_NAME =
  "absolute top-1/2 z-10 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 opacity-100 shadow-md transition hover:bg-white lg:opacity-0 lg:focus-visible:opacity-100 lg:group-hover/slider:opacity-100";

function SlideImage({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full shrink-0 items-center justify-center text-slate-400">
        <Building2 className="h-10 w-10" aria-hidden />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={getAssetUrl(src)}
      alt={alt}
      loading="lazy"
      draggable={false}
      onError={() => setHasError(true)}
      className="h-full w-full shrink-0 select-none object-cover"
    />
  );
}

export function PropertySearchListingImageSlider({ images, alt }: PropertySearchListingImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

  // The slider sits inside the details link, so the buttons must not navigate
  const handleStep = (step: number) => (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setActiveIndex((current) => Math.min(Math.max(current + step, 0), images.length - 1));
  };

  return (
    <div className="group/slider h-full w-full overflow-hidden lg:absolute lg:inset-0">
      <div
        className="flex h-full w-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {images.map((image) => (
          <SlideImage key={image} src={image} alt={alt} />
        ))}
      </div>

      {hasMultipleImages ? (
        <>
          {activeIndex > 0 ? (
            <button type="button" aria-label="Previous image" onClick={handleStep(-1)} className={`${ARROW_CLASS_NAME} left-2`}>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
            </button>
          ) : null}
          {activeIndex < images.length - 1 ? (
            <button type="button" aria-label="Next image" onClick={handleStep(1)} className={`${ARROW_CLASS_NAME} right-2`}>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          ) : null}
          <div className="pointer-events-none absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-2 sm:bottom-12" aria-hidden>
            {images.map((image, index) => (
              <span
                key={image}
                className={`h-2.25 w-2.25 rounded-full border-2 border-white transition-colors ${
                  index === activeIndex ? "bg-sky-400" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
