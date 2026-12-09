"use client";

import { Building2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { getAssetUrl } from "@/services/apiClient";

type PropertySearchListingImageSliderProps = {
  images: string[];
  alt: string;
};

const AUTOPLAY_INTERVAL_MS = 3000;
const DRAG_THRESHOLD_PX = 5;

function SlideImage({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full shrink-0 snap-center items-center justify-center text-slate-400">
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
      className="h-full w-full shrink-0 snap-center select-none object-cover"
    />
  );
}

export function PropertySearchListingImageSlider({ images, alt }: PropertySearchListingImageSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ isPointerDown: false, hasMoved: false, startX: 0, startScrollLeft: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  }, []);

  // The timer restarts after every change, so a manual swipe delays the next autoplay
  useEffect(() => {
    if (!hasMultipleImages) return;

    const timer = setInterval(() => {
      if (dragRef.current.isPointerDown) return;
      scrollToIndex((activeIndex + 1) % images.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [activeIndex, hasMultipleImages, images.length, scrollToIndex]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !hasMultipleImages) return;
    dragRef.current = { isPointerDown: true, hasMoved: false, startX: event.clientX, startScrollLeft: track.scrollLeft };
    track.style.scrollSnapType = "none";
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track || !drag.isPointerDown) return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > DRAG_THRESHOLD_PX) drag.hasMoved = true;
    track.scrollLeft = drag.startScrollLeft - distance;
  };

  const endDrag = () => {
    const track = trackRef.current;
    if (!track || !dragRef.current.isPointerDown) return;
    dragRef.current.isPointerDown = false;
    track.style.scrollSnapType = "";
    scrollToIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  // A drag must not open the property link
  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.hasMoved) return;
    event.preventDefault();
    event.stopPropagation();
    dragRef.current.hasMoved = false;
  };

  return (
    <div className="h-full w-full overflow-hidden lg:absolute lg:inset-0">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onClickCapture={handleClickCapture}
        className={`flex h-full w-full snap-x snap-mandatory overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden ${
          hasMultipleImages ? "cursor-grab active:cursor-grabbing" : ""
        }`}
      >
        {images.map((image) => (
          <SlideImage key={image} src={image} alt={alt} />
        ))}
      </div>

      {hasMultipleImages ? (
        <div className="pointer-events-none absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-2 sm:bottom-12" aria-hidden>
          {images.map((image, index) => (
            <span
              key={image}
              className={`h-2.25 w-2.25 rounded-full border border-white transition-colors ${
                index === activeIndex ? "bg-sky-400" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
