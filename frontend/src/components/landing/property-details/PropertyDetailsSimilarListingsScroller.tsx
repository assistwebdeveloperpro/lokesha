"use client";

import { useRef, type MouseEvent, type PointerEvent, type ReactNode } from "react";

const DRAG_THRESHOLD_PX = 5;

type PropertyDetailsSimilarListingsScrollerProps = {
  children: ReactNode;
};

export function PropertyDetailsSimilarListingsScroller({
  children,
}: PropertyDetailsSimilarListingsScrollerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const container = containerRef.current;
    if (!container) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startScroll: container.scrollLeft,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const container = containerRef.current;
    if (!drag.active || !container) return;
    const delta = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) < DRAG_THRESHOLD_PX) return;
    drag.moved = true;
    container.scrollLeft = drag.startScroll - delta;
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  const suppressClickAfterDrag = (event: MouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    dragRef.current.moved = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
      onClickCapture={suppressClickAfterDrag}
      onDragStart={(event) => event.preventDefault()}
      className="-mx-1 flex cursor-grab touch-pan-x snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-1 pb-1 [-ms-overflow-style:none] scrollbar-none active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
    >
      {children}
    </div>
  );
}
