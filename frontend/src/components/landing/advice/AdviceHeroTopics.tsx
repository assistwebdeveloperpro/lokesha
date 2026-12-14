"use client";

import type { MouseEvent } from "react";
import {
  ADVICE_GUIDES,
  ADVICE_GUIDE_SELECT_EVENT,
  buildAdviceGuideAnchorId,
} from "./advice-data";

export function AdviceHeroTopics() {
  const handleSelect = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    window.history.pushState(null, "", `#${buildAdviceGuideAnchorId(id)}`);
    window.dispatchEvent(new CustomEvent<string>(ADVICE_GUIDE_SELECT_EVENT, { detail: id }));
  };

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4" aria-label="Guide topics">
      {ADVICE_GUIDES.map(({ id, title, icon: Icon }) => (
        <li key={id}>
          <a
            href={`#${buildAdviceGuideAnchorId(id)}`}
            onClick={(event) => handleSelect(event, id)}
            className="group flex h-full flex-col items-start gap-3 rounded-2xl bg-white/80 p-4 shadow-sm shadow-slate-900/5 ring-1 ring-sky-100 backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:ring-sky-300"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600 transition group-hover:bg-sky-500 group-hover:text-white">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-sm font-semibold text-navy-blue">{title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
