import { ArrowRight, Calculator, Lightbulb } from "lucide-react";
import { AdviceHeroTopics } from "./AdviceHeroTopics";
import { AdviceScrollLink } from "./AdviceScrollLink";

export function AdviceHeroSection() {
  return (
    <section
      aria-labelledby="advice-hero-title"
      className="relative overflow-hidden bg-linear-to-br from-sky-50 via-white to-sky-100"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sky-200/50 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto grid w-full max-w-360 items-center gap-10 px-3 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:px-8 lg:py-20">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase">
            <Lightbulb className="h-4 w-4" aria-hidden />
            Lokesha Advice
          </span>
          <h1
            id="advice-hero-title"
            className="mt-4 font-heading text-3xl leading-tight font-bold text-navy-blue sm:text-4xl lg:text-5xl"
          >
            Expert guidance for every <span className="text-sky-500">property decision</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0">
            Practical guides and free tools to help you buy, rent and invest with confidence.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <AdviceScrollLink
              targetId="advice-guides"
              className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r-navy-blue px-5 py-2.5 text-sm font-semibold text-white shadow-md"
            >
              Browse guides
              <ArrowRight className="h-4 w-4" aria-hidden />
            </AdviceScrollLink>
            <AdviceScrollLink
              targetId="emi-calculator"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-sky-700 shadow-md ring-1 ring-sky-200 transition hover:bg-sky-50"
            >
              <Calculator className="h-4 w-4" aria-hidden />
              EMI calculator
            </AdviceScrollLink>
          </div>
        </div>

        <AdviceHeroTopics />
      </div>
    </section>
  );
}
