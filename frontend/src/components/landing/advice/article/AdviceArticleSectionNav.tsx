"use client";

import { useEffect, useState } from "react";
import { ListChecks } from "lucide-react";
import { AdviceScrollLink } from "../AdviceScrollLink";

type AdviceArticleSectionNavProps = {
  items: { id: string; label: string }[];
};

export function AdviceArticleSectionNav({ items }: AdviceArticleSectionNavProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    items.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="In this guide"
      className="overflow-hidden rounded-2xl bg-white shadow-md shadow-slate-900/5 ring-1 ring-slate-200"
    >
      <div className="flex items-center gap-3 border-b border-sky-100 bg-linear-to-r from-sky-50 to-white px-5 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-sky-500 to-sky-400 text-white shadow-sm shadow-sky-500/30">
          <ListChecks className="h-4.5 w-4.5" aria-hidden />
        </span>
        <p className="text-sm font-semibold text-navy-blue">In this guide</p>
      </div>
      <ol className="space-y-1 p-3">
        {items.map(({ id, label }, index) => {
          const isActive = id === activeId;
          return (
            <li key={id} onClick={() => setActiveId(id)}>
              <AdviceScrollLink
                targetId={id}
                updateHash={false}
                className={`flex items-start gap-3 rounded-xl px-3 py-2.5 text-sm leading-snug font-semibold transition ${
                  isActive
                    ? "bg-sky-100 text-sky-700"
                    : "text-slate-600 hover:bg-sky-50 hover:text-sky-700"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isActive ? "bg-sky-500 text-white" : "bg-sky-100 text-sky-700"
                  }`}
                >
                  {index + 1}
                </span>
                <span className="pt-0.5">{label}</span>
              </AdviceScrollLink>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
