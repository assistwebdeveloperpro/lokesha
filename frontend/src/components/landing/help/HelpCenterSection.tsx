"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search, SearchX } from "lucide-react";
import { HELP_CATEGORIES, type HelpCategoryId } from "./help-data";

type ActiveCategory = HelpCategoryId | "all";

export function HelpCenterSection() {
  const [category, setCategory] = useState<ActiveCategory>("all");
  const [query, setQuery] = useState("");

  const visibleCategories = useMemo(() => {
    const term = query.trim().toLowerCase();

    return HELP_CATEGORIES.filter(({ id }) => category === "all" || id === category)
      .map((item) => ({
        ...item,
        faqs: term
          ? item.faqs.filter((faq) => `${faq.question} ${faq.answer}`.toLowerCase().includes(term))
          : item.faqs,
      }))
      .filter((item) => item.faqs.length > 0);
  }, [category, query]);

  return (
    <section id="help-center" aria-labelledby="help-center-title" className="w-full scroll-mt-24">
      <div className="mx-auto w-full max-w-360 px-3 py-10 sm:px-6 lg:px-8 lg:py-16">
        <h2 id="help-center-title" className="sr-only">
          Help topics and frequently asked questions
        </h2>

        <div className="relative mx-auto -mt-2 max-w-2xl">
          <Search
            className="pointer-events-none absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions for answer"
            aria-label="Search help articles"
            className="w-full rounded-full bg-white py-4 pr-5 pl-13 text-sm text-slate-800 shadow-xl shadow-sky-900/10 ring-1 ring-sky-400 transition outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <div
          role="group"
          aria-label="Filter by topic"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
            className={`rounded-full px-4 py-2 text-xs font-semibold ring-1 transition sm:text-sm hover:cursor-pointer ${
              category === "all"
                ? "bg-navy-blue text-white ring-navy-blue"
                : "bg-white text-slate-600 ring-slate-200 hover:ring-sky-300"
            }`}
          >
            All topics
          </button>
          {HELP_CATEGORIES.map(({ id, label, icon: Icon }) => {
            const isActive = category === id;

            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCategory(isActive ? "all" : id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ring-1 hover:cursor-pointer transition sm:text-sm ${
                  isActive
                    ? "bg-navy-blue text-white ring-navy-blue"
                    : "bg-white text-slate-600 ring-slate-200 hover:ring-sky-300"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {label}
              </button>
            );
          })}
        </div>

        {visibleCategories.length === 0 ? (
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center rounded-3xl bg-white px-4 py-14 text-center ring-1 ring-slate-200">
            <SearchX className="h-10 w-10 text-slate-300" aria-hidden />
            <p className="mt-3 text-sm font-semibold text-navy-blue">No results found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try different keywords or contact our support team below.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
            {visibleCategories.map(({ id, label, description, icon: Icon, accent, faqs }) => (
              <article
                key={id}
                aria-labelledby={`help-card-${id}`}
                className="relative overflow-hidden rounded-3xl bg-white p-4 shadow-lg shadow-slate-900/5 ring-1 ring-slate-200 sm:p-6"
              >
                <div
                  className={`pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-linear-to-br ${accent.glow} to-transparent blur-2xl`}
                  aria-hidden
                />

                <header className="relative flex items-center gap-4">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${accent.iconBg} ${accent.iconText}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3
                      id={`help-card-${id}`}
                      className="text-base font-bold text-navy-blue sm:text-lg"
                    >
                      {label}
                    </h3>
                    <p className="text-xs text-slate-500 sm:text-sm">{description}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${accent.badge}`}
                  >
                    {faqs.length} {faqs.length === 1 ? "answer" : "answers"}
                  </span>
                </header>

                <div className="relative mt-5 space-y-2.5">
                  {faqs.map(({ question, answer }, index) => (
                    <details
                      key={question}
                      className={`group rounded-2xl bg-slate-50/80 ring-1 ring-slate-100 transition open:bg-white open:shadow-md open:shadow-slate-900/5 ${accent.openRing}`}
                    >
                      <summary className="flex cursor-pointer list-none items-center gap-3 p-3.5 marker:hidden sm:p-4 [&::-webkit-details-marker]:hidden">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${accent.iconBg} ${accent.iconText}`}
                        >
                          {index + 1}
                        </span>
                        <span className="flex-1 text-sm font-semibold text-navy-blue">
                          {question}
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                          aria-hidden
                        />
                      </summary>
                      <p className="px-3.5 pb-4 pl-13 text-sm leading-relaxed text-slate-600 sm:px-4 sm:pb-4 sm:pl-14">
                        {answer}
                      </p>
                    </details>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
