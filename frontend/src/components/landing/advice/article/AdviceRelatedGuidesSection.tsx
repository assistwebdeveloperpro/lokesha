import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ADVICE_BASE_PATH, buildAdviceGuideHref, getRelatedGuides } from "../advice-data";

type AdviceRelatedGuidesSectionProps = {
  currentSlug: string;
};

export function AdviceRelatedGuidesSection({ currentSlug }: AdviceRelatedGuidesSectionProps) {
  const relatedGuides = getRelatedGuides(currentSlug);

  return (
    <section
      aria-labelledby="advice-related-title"
      className="w-full bg-linear-to-b from-white to-sky-50"
    >
      <div className="mx-auto w-full max-w-360 px-3 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2
            id="advice-related-title"
            className="font-heading text-2xl leading-tight font-bold text-navy-blue sm:text-3xl"
          >
            Keep reading
          </h2>
          <Link
            href={ADVICE_BASE_PATH}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-700"
          >
            All guides
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {relatedGuides.map(({ id, title, summary, icon: Icon, readMinutes }) => (
            <Link
              key={id}
              href={buildAdviceGuideHref(id)}
              className="group flex flex-col rounded-2xl bg-white p-5 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/10 hover:ring-sky-300"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-600 transition group-hover:bg-sky-500 group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-semibold text-navy-blue">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                {readMinutes} min read
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
