"use client";

import { useEffect, useRef, useState } from "react";

const SITE_HEADER_OFFSET_PX = 64;

export function useIsHeaderStuck() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsStuck(!entry.isIntersecting && entry.boundingClientRect.top < SITE_HEADER_OFFSET_PX),
      { rootMargin: `-${SITE_HEADER_OFFSET_PX}px 0px 0px 0px` },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return { sentinelRef, isStuck };
}
