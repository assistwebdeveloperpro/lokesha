"use client";

import { useEffect, useRef } from "react";

const DRAG_THRESHOLD_PX = 5;

export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let isDown = false;
    let isDragging = false;
    let startX = 0;
    let startScrollLeft = 0;

    const onMouseDown = (event: MouseEvent) => {
      if (event.button !== 0) return;
      isDown = true;
      isDragging = false;
      startX = event.clientX;
      startScrollLeft = element.scrollLeft;
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!isDown) return;
      const deltaX = event.clientX - startX;
      if (!isDragging && Math.abs(deltaX) < DRAG_THRESHOLD_PX) return;
      isDragging = true;
      element.scrollLeft = startScrollLeft - deltaX;
    };

    const onMouseUp = () => {
      isDown = false;
    };

    const onClickCapture = (event: MouseEvent) => {
      if (!isDragging) return;
      event.preventDefault();
      event.stopPropagation();
      isDragging = false;
    };

    const onWheel = (event: WheelEvent) => {
      if (element.scrollWidth <= element.clientWidth) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      element.scrollLeft += event.deltaY;
      event.preventDefault();
    };

    element.addEventListener("mousedown", onMouseDown);
    element.addEventListener("click", onClickCapture, true);
    element.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      element.removeEventListener("mousedown", onMouseDown);
      element.removeEventListener("click", onClickCapture, true);
      element.removeEventListener("wheel", onWheel);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  return ref;
}
