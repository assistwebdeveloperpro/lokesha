import { useRef, type PointerEvent } from "react";

const SWIPE_THRESHOLD_PX = 50;

type UseGallerySwipeOptions = {
  onPrev: () => void;
  onNext: () => void;
};

// Mouse drag and touch swipe; vertical page scroll stays native via touch-pan-y on the element
export function useGallerySwipe({ onPrev, onNext }: UseGallerySwipeOptions) {
  const startRef = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button, a")) return;
    startRef.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const start = startRef.current;
    startRef.current = null;
    if (!start) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX || Math.abs(deltaX) < Math.abs(deltaY)) return;

    if (deltaX < 0) onNext();
    else onPrev();
  };

  const onPointerCancel = () => {
    startRef.current = null;
  };

  return {
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    className: "touch-pan-y select-none cursor-grab active:cursor-grabbing",
  };
}
