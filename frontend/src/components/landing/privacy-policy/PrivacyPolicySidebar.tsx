"use client";

import { ListTree, Mail } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PRIVACY_CONTACT_EMAIL, PRIVACY_SECTIONS } from "./privacy-policy-data";

const SECTION_IDS = PRIVACY_SECTIONS.map((section) => section.id);

function useActiveSection() {
  const [activeId, setActiveId] = useState(SECTION_IDS[0]);

  useEffect(() => {
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        const current = SECTION_IDS.find((id) => visible.has(id));
        if (current) setActiveId(current);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return [activeId, setActiveId] as const;
}

export function PrivacyPolicySidebar() {
  const [activeId, setActiveId] = useActiveSection();
  const activeIndex = SECTION_IDS.indexOf(activeId);
  const progress = ((activeIndex + 1) / SECTION_IDS.length) * 100;

  const handleSelect = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
      <nav
        aria-label="Privacy policy contents"
        className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70"
      >
        <div className="border-b border-slate-100 bg-linear-to-br from-sky-50 to-white p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sky-600 shadow-sm ring-1 ring-sky-100">
              <ListTree className="h-4.5 w-4.5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-navy-blue">Table of contents</p>
              <p className="text-xs text-slate-500">
                Section {activeIndex + 1} of {SECTION_IDS.length}
              </p>
            </div>
          </div>
          <div
            className="mt-4 h-1.5 overflow-hidden rounded-full bg-sky-100"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            aria-label="Reading progress"
          >
            <div
              className="h-full rounded-full bg-sky-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <ol className="max-h-[52vh] space-y-0.5 overflow-y-auto p-2.5">
          {PRIVACY_SECTIONS.map((section, index) => {
            const isActive = section.id === activeId;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => handleSelect(event, section.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-sky-50 font-semibold text-navy-blue"
                      : "text-slate-600 hover:bg-slate-50 hover:text-navy-blue"
                  }`}
                >
                  <span
                    className={`absolute top-2.5 bottom-2.5 left-0 w-0.75 rounded-full bg-sky-500 transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden
                  />
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-sky-500 text-white"
                        : "bg-slate-100 text-slate-500 group-hover:bg-sky-100 group-hover:text-sky-700"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0 leading-snug">{section.title}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="hidden rounded-2xl bg-navy-blue p-5 text-white shadow-sm lg:block">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sky-300 ring-1 ring-white/10">
          <Mail className="h-4 w-4" aria-hidden />
        </span>
        <p className="mt-3 text-sm font-bold">Have a privacy question?</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          Our team is happy to help with any request about your data.
        </p>
        <Link
          href={`mailto:${PRIVACY_CONTACT_EMAIL}`}
          className="mt-3 inline-block text-sm font-semibold text-sky-300 transition-colors hover:text-white"
        >
          {PRIVACY_CONTACT_EMAIL}
        </Link>
      </div>
    </aside>
  );
}
