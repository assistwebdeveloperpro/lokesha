"use client";

import { Building2, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { getAssetUrl } from "@/services/apiClient";

const SWIPE_THRESHOLD_PX = 50;
const DRAG_CLICK_GUARD_PX = 5;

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
    <div className="relative h-full w-full shrink-0">
      <Image
        src={getAssetUrl(src)}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 320px, 100vw"
        draggable={false}
        onError={() => setHasError(true)}
        className="select-none object-cover"
      />
    </div>
  );
}

export function PropertySearchListingImageSlider({ images, alt }: PropertySearchListingImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const hasMultipleImages = images.length > 1;

  const clampIndex = (index: number) => Math.min(Math.max(index, 0), images.length - 1);

  // The slider sits inside the details link, so the buttons must not navigate
  const handleStep = (step: number) => (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setActiveIndex((current) => clampIndex(current + step));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!hasMultipleImages || (event.pointerType === "mouse" && event.button !== 0)) return;
    if ((event.target as HTMLElement).closest("button")) return;
    startXRef.current = event.clientX;
    hasDraggedRef.current = false;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const delta = event.clientX - startXRef.current;
    if (Math.abs(delta) > DRAG_CLICK_GUARD_PX) hasDraggedRef.current = true;
    const isAtEdge = (activeIndex === 0 && delta > 0) || (activeIndex === images.length - 1 && delta < 0);
    setDragOffset(isAtEdge ? delta / 3 : delta);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const width = containerRef.current?.offsetWidth ?? 0;
    const threshold = Math.min(SWIPE_THRESHOLD_PX, width / 4);
    if (dragOffset <= -threshold) setActiveIndex((current) => clampIndex(current + 1));
    else if (dragOffset >= threshold) setActiveIndex((current) => clampIndex(current - 1));
    setIsDragging(false);
    setDragOffset(0);
    event.currentTarget.releasePointerCapture(event.pointerId);
  };

  // Swallow the click that follows a drag so the details link is not opened
  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!hasDraggedRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    hasDraggedRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClickCapture={handleClickCapture}
      onMouseDown={(event) => hasMultipleImages && event.preventDefault()}
      className={`group/slider h-full w-full touch-pan-y overflow-hidden lg:absolute lg:inset-0 ${
        hasMultipleImages ? (isDragging ? "cursor-grabbing" : "cursor-grab") : ""
      }`}
    >
      <div
        className={`flex h-full w-full ${isDragging ? "" : "transition-transform duration-500 ease-in-out"}`}
        style={{ transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))` }}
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
          <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2" aria-hidden>
            {images.map((image, index) => (
              <span
                key={image}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === activeIndex ? "bg-sky-400" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
