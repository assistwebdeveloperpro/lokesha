"use client";

import { useEffect, useRef, useState } from "react";

type PropertyDetailsDescriptionProps = {
  description: string;
};

const TOGGLE_BUTTON_CLASS =
  "cursor-pointer text-sm font-semibold text-sky-600 transition hover:text-sky-700";

export function PropertyDetailsDescription({ description }: PropertyDetailsDescriptionProps) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    const measure = () => {
      if (expanded) return;
      setIsOverflowing(element.scrollHeight > element.clientHeight + 1);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [description, expanded]);

  return (
    <div className="relative">
      <p
        ref={textRef}
        className={`whitespace-pre-wrap break-words text-[13px] leading-relaxed text-slate-600 sm:text-sm ${
          expanded ? "" : "max-h-[calc(1.625em*5)] overflow-hidden"
        }`}
      >
        {description}
        {expanded ? (
          <>
            {" "}
            <button type="button" onClick={() => setExpanded(false)} className={TOGGLE_BUTTON_CLASS}>
              Show less
            </button>
          </>
        ) : null}
      </p>
      {!expanded && isOverflowing ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={`absolute bottom-0 right-0 bg-white pl-2 ${TOGGLE_BUTTON_CLASS}`}
        >
          ... Show more
        </button>
      ) : null}
    </div>
  );
}
