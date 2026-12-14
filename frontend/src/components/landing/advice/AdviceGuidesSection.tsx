"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import {
  ADVICE_GUIDES,
  ADVICE_GUIDE_SELECT_EVENT,
  buildAdviceGuideAnchorId,
  buildAdviceGuideHref,
} from "./advice-data";
import { scrollToElement } from "./scroll-to-element";

const CARDS_PER_ROW = 2;
const POINTS_PER_CARD = 3;

const ACCENTS = [
  { icon: "bg-sky-100 text-sky-600", bar: "from-sky-400 to-sky-600" },
  { icon: "bg-amber-100 text-amber-600", bar: "from-amber-300 to-amber-500" },
  { icon: "bg-emerald-100 text-emerald-600", bar: "from-emerald-300 to-emerald-500" },
  { icon: "bg-violet-100 text-violet-600", bar: "from-violet-300 to-violet-500" },
  { icon: "bg-rose-100 text-rose-600", bar: "from-rose-300 to-rose-500" },
  { icon: "bg-teal-100 text-teal-600", bar: "from-teal-300 to-teal-500" },
];

const GUIDE_ROWS = Array.from({ length: Math.ceil(ADVICE_GUIDES.length / CARDS_PER_ROW) }, (_, row) =>
  ADVICE_GUIDES.slice(row * CARDS_PER_ROW, (row + 1) * CARDS_PER_ROW).map((guide, column) => ({
    guide,
    index: row * CARDS_PER_ROW + column,
  })),
);

export function AdviceGuidesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRow = Math.floor(activeIndex / CARDS_PER_ROW);

  useEffect(() => {
    const syncActiveFromHash = () => {
      const anchorId = window.location.hash.slice(1);
      const index = ADVICE_GUIDES.findIndex(({ id }) => buildAdviceGuideAnchorId(id) === anchorId);
      if (index >= 0) setActiveIndex(index);
    };

    const handleSelect = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const index = ADVICE_GUIDES.findIndex((guide) => guide.id === id);
      if (index < 0) return;

      setActiveIndex(index);
      scrollToElement(buildAdviceGuideAnchorId(id), "center");
    };

    syncActiveFromHash();
    window.addEventListener("hashchange", syncActiveFromHash);
    window.addEventListener(ADVICE_GUIDE_SELECT_EVENT, handleSelect);
    return () => {
      window.removeEventListener("hashchange", syncActiveFromHash);
      window.removeEventListener(ADVICE_GUIDE_SELECT_EVENT, handleSelect);
    };
  }, []);

  return (
    <section id="advice-guides" aria-labelledby="advice-guides-title" className="w-full scroll-mt-24">
      <div className="mx-auto w-full max-w-360 px-3 py-10 sm:px-6 lg:px-8 lg:py-16">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="advice-guides-title"
            className="font-heading text-2xl leading-tight font-bold text-navy-blue sm:text-3xl lg:text-4xl"
          >
            Guides to help you decide
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Short, practical reads on the things that matter most before you sign anything.
          </p>
        </header>

        <div className="mt-10 flex flex-col gap-4 lg:gap-6">
          {GUIDE_ROWS.map((cards, row) => (
            <div key={row} className="flex flex-col gap-4 md:flex-row lg:gap-6">
              {cards.map(({ guide, index }) => {
                const { id, title, summary, icon: Icon, points, readMinutes } = guide;
                const isActive = index === activeIndex;
                const accent = ACCENTS[index % ACCENTS.length];
                const widthClass =
                  row !== activeRow ? "md:flex-1" : isActive ? "md:flex-[3]" : "md:flex-[2]";

                return (
                  <article
                    key={id}
                    id={buildAdviceGuideAnchorId(id)}
                    className={`group relative flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-3xl p-6 transition-all duration-500 sm:p-7 ${widthClass} ${
                      isActive
                        ? "bg-linear-to-br from-[#12192b] to-sky-900 text-white shadow-xl shadow-sky-900/20"
                        : "bg-white shadow-sm shadow-slate-900/5 ring-1 ring-slate-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/10 hover:ring-sky-300"
                    }`}
                  >
                    {!isActive && (
                      <span
                        className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${accent.bar}`}
                        aria-hidden
                      />
                    )}
                    <div className="relative flex items-center gap-3">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                          isActive ? "bg-white/15 text-white" : accent.icon
                        }`}
                      >
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      {index === 0 && (
                        <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold tracking-wide text-slate-900 uppercase">
                          Start here
                        </span>
                      )}
                    </div>

                    <h3 className="relative mt-5 text-xl font-semibold">
                      <button
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => {
                          setActiveIndex(index);
                          scrollToElement(buildAdviceGuideAnchorId(id), "center");
                        }}
                        className={`cursor-pointer text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none ${
                          isActive ? "text-white" : "text-navy-blue"
                        }`}
                      >
                        {title}
                      </button>
                    </h3>
                    <p
                      className={`relative mt-2 max-w-md text-sm leading-relaxed ${
                        isActive ? "text-sky-100" : "text-slate-600"
                      }`}
                    >
                      {summary}
                    </p>

                    <ul className="relative mt-5 space-y-2.5">
                      {points.slice(0, POINTS_PER_CARD).map((point) => (
                        <li
                          key={point}
                          className={`flex items-start gap-2 text-sm ${
                            isActive ? "text-sky-50" : "text-slate-700"
                          }`}
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isActive ? "text-amber-300" : "text-sky-500"
                            }`}
                            aria-hidden
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-auto flex items-center justify-between gap-3 pt-6">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                          isActive ? "bg-white/10 text-sky-100" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" aria-hidden />
                        {readMinutes} min read
                      </span>
                      <Link
                        href={buildAdviceGuideHref(id)}
                        className={`relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold ${
                          isActive ? "text-white" : "text-sky-600 hover:text-sky-700"
                        }`}
                      >
                        Read guide
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full transition group-hover:rotate-45 ${
                            isActive ? "bg-white text-slate-900" : "bg-sky-500 text-white"
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
