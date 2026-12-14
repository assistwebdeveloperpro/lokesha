import { CheckCircle2, Lightbulb } from "lucide-react";
import type { AdviceGuide } from "../advice-data";
import { AdviceArticleSectionNav } from "./AdviceArticleSectionNav";

type AdviceArticleBodySectionProps = {
  guide: AdviceGuide;
};

const toSectionId = (index: number) => `section-${index + 1}`;

export function AdviceArticleBodySection({ guide }: AdviceArticleBodySectionProps) {
  const { sections, points } = guide;

  return (
    <section aria-label="Guide content" className="w-full bg-slate-50/60">
      <div className="mx-auto grid w-full max-w-360 gap-8 px-3 py-10 sm:px-6 lg:grid-cols-[20rem_1fr] lg:gap-12 lg:px-8 lg:py-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <AdviceArticleSectionNav
            items={sections.map(({ heading }, index) => ({
              id: toSectionId(index),
              label: heading,
            }))}
          />
        </aside>

        <article className="min-w-0 max-w-3xl">
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-sky-50 to-white p-5 shadow-sm shadow-sky-900/5 ring-1 ring-sky-100 sm:p-7">
            <span
              className="absolute inset-y-0 left-0 w-1.5 bg-linear-to-b from-sky-500 to-sky-300"
              aria-hidden
            />
            <p className="flex items-center gap-2.5 text-xl font-bold text-navy-blue sm:text-2xl">
              <Lightbulb className="h-6 w-6 text-sky-500" aria-hidden />
              Key takeaways
            </p>
            <ul className="mt-4 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-6">
            {sections.map(({ heading, paragraphs, bullets }, index) => (
              <section
                key={heading}
                id={toSectionId(index)}
                aria-labelledby={`${toSectionId(index)}-title`}
                className="scroll-mt-28 rounded-2xl bg-white p-5 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200 sm:p-7"
              >
                <h2
                  id={`${toSectionId(index)}-title`}
                  className="flex items-center gap-3 font-heading text-lg font-bold text-navy-blue sm:text-xl"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-sky-500 to-sky-400 text-sm font-bold text-white shadow-sm shadow-sky-500/30">
                    {index + 1}
                  </span>
                  {heading}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {bullets && (
                  <ul className="mt-5 space-y-2.5 rounded-xl bg-sky-50/70 p-4 ring-1 ring-sky-100 sm:p-5">
                    {bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-slate-700 sm:text-base"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-sky-500"
                          aria-hidden
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
