import { Clock } from "lucide-react";
import { PropertyDetailsBreadcrumbs } from "@/components/landing/property-details/PropertyDetailsBreadcrumbs";
import { ADVICE_BASE_PATH, type AdviceGuide } from "../advice-data";

type AdviceArticleHeroSectionProps = {
  guide: AdviceGuide;
};

export function AdviceArticleHeroSection({ guide }: AdviceArticleHeroSectionProps) {
  const { title, intro, icon: Icon, readMinutes } = guide;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Lokesha Advice", href: ADVICE_BASE_PATH },
    { label: title },
  ];

  return (
    <section
      aria-labelledby="advice-article-title"
      className="relative w-full overflow-hidden border-b border-sky-200 bg-linear-to-br from-sky-100 via-sky-50 to-sky-100"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(14,165,233,0.18)_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-sky-300/40 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-28 h-96 w-96 rounded-full border-40 border-sky-200/60"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/3 right-[12%] hidden h-4 w-4 rounded-full bg-sky-400/70 lg:block"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-1/4 left-[10%] hidden h-6 w-6 rotate-45 rounded-md border-2 border-sky-400/60 lg:block"
        aria-hidden
      />

      <div className="relative mx-auto w-full max-w-360 px-3 pt-4 pb-10 text-center sm:px-6 sm:pb-12 lg:px-8 lg:pb-16">
        <div className="flex justify-start">
          <PropertyDetailsBreadcrumbs items={breadcrumbs} />
        </div>

        <span className="mt-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-sky-500 to-sky-400 text-white shadow-lg shadow-sky-500/30">
          <Icon className="h-7 w-7" aria-hidden />
        </span>
        <h1
          id="advice-article-title"
          className="mx-auto mt-4 max-w-3xl font-heading text-2xl leading-tight font-bold text-navy-blue sm:text-3xl lg:text-4xl"
        >
          {title}
        </h1>
        <span
          className="mx-auto mt-4 block h-1 w-16 rounded-full bg-linear-to-r from-sky-500 to-sky-300"
          aria-hidden
        />
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {intro}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-md shadow-sky-900/5 ring-1 ring-sky-100">
          <Clock className="h-3.5 w-3.5 text-sky-500" aria-hidden />
          {readMinutes} min read
        </span>
      </div>
    </section>
  );
}
