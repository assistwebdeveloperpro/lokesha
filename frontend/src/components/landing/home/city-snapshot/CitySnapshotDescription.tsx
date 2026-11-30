"use client";

import { useId, useState } from "react";
import type { CityDescription } from "./citySnapshotContent";

type CitySnapshotDescriptionProps = {
  paragraphs: CityDescription;
};

// Cuts at the word nearest to half so no word is split
function getHalfText(text: string) {
  const middle = text.indexOf(" ", Math.floor(text.length / 2));
  return (middle === -1 ? text : text.slice(0, middle)).trimEnd();
}

export function CitySnapshotDescription({ paragraphs }: CitySnapshotDescriptionProps) {
  const [firstParagraph, secondParagraph] = paragraphs;
  const [isExpanded, setIsExpanded] = useState(false);
  const secondId = useId();

  return (
    <div className="mt-5">
      <p className="text-sm leading-7 text-slate-600">{firstParagraph}</p>

      <p id={secondId} className="mt-4 text-sm leading-7 text-slate-600">
        {isExpanded ? secondParagraph : `${getHalfText(secondParagraph)}... `}
        <button
          type="button"
          onClick={() => setIsExpanded((current) => !current)}
          aria-expanded={isExpanded}
          aria-controls={secondId}
          className="ml-1 rounded font-semibold text-sky-600 transition hover:cursor-pointer hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
        >
          {isExpanded ? "Read less" : "Read more"}
        </button>
      </p>
    </div>
  );
}
