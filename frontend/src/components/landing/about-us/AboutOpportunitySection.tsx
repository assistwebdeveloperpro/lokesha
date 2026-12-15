import Link from "next/link";
import { ArrowRight, Building2, KeyRound, type LucideIcon, Plus, Search } from "lucide-react";
import {
  buildLandingUrl,
  EXPLORE_PROPERTIES_HREF,
} from "@/lib/property-search-url/buildLandingUrl";

type OpportunityAction = {
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: LucideIcon;
};

const SECTION_TITLE = "Don't Miss Out Opportunity!";
const SECTION_SUBTITLE =
  "Thousands of buyers, tenants and owners are already connecting on Lokesha. Your next move is one tap away.";

const ACTIONS: OpportunityAction[] = [
  {
    title: "Find your property",
    description: "Browse fresh listings to buy and compare homes, plots and offices.",
    href: EXPLORE_PROPERTIES_HREF,
    cta: "Start searching",
    icon: Search,
  },
  {
    title: "Rent a place",
    description: "Connect directly with owners for flats, PGs and shops, with no brokerage.",
    href: buildLandingUrl({ category: "residential", cityName: null, transaction: "rent" }),
    cta: "Explore rentals",
    icon: KeyRound,
  },
  {
    title: "Discover new projects",
    description: "Be the first to see newly launched projects from trusted builders.",
    href: "/new-projects",
    cta: "View projects",
    icon: Building2,
  },
];

export function AboutOpportunitySection() {
  return (
    <section
      aria-labelledby="about-opportunity-title"
      className="relative w-full overflow-hidden bg-linear-to-b from-white via-sky-50/60 to-white"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-360 px-3 py-10 sm:px-6 lg:px-8 lg:py-16">
        <header className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-500" aria-hidden />
            Get started today
          </span>
          <h2
            id="about-opportunity-title"
            className="mt-4 text-2xl leading-tight font-bold text-navy-blue sm:text-3xl lg:text-4xl"
          >
            Don&apos;t Miss Out <span className="text-sky-500">Opportunity!</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {SECTION_SUBTITLE}
          </p>
        </header>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {ACTIONS.map(({ title, description, href, cta, icon: Icon }, index) => (
            <li key={title}>
              <Link
                href={href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white p-6 shadow-md shadow-slate-900/5 transition duration-300 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-500/15"
              >
                <span
                  className="pointer-events-none absolute -top-2 right-4 text-7xl font-black text-sky-100 transition group-hover:text-sky-200"
                  aria-hidden
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-sky-500 to-sky-400 text-white shadow-lg shadow-sky-500/30 transition group-hover:scale-105 group-hover:-rotate-3">
                  <Icon className="h-7 w-7" aria-hidden />
                </span>
                <h3 className="relative mt-5 text-lg font-semibold text-navy-blue">{title}</h3>
                <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
                <span className="relative mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-600">
                  {cta}
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 transition group-hover:bg-sky-600">
                    <ArrowRight
                      className="h-3.5 w-3.5 text-sky-600 transition group-hover:translate-x-0.5 group-hover:text-white"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                  </span>
                </span>
                <span
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-sky-500 to-sky-300 transition duration-300 group-hover:scale-x-100"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="relative mt-10 overflow-hidden rounded-3xl border border-sky-100 bg-linear-to-r from-sky-50 via-white to-sky-100 px-5 py-8 text-center shadow-xl shadow-sky-900/10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:text-left">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.35),transparent_60%)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full border-28 border-white/5"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -top-10 right-1/3 h-28 w-28 rounded-full border-18 border-sky-400/10"
            aria-hidden
          />
          <div className="relative max-w-2xl">
            <h3 className="text-xl font-bold text-navy-blue sm:text-2xl">
              Have a property to sell or rent?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-base">
              Post your listing in minutes and reach genuine buyers and tenants directly.
            </p>
          </div>
          <Link
            href="/post-property"
            className="group relative mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-blue py-2 pr-5 pl-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-navy-sidebar-active lg:mt-0 lg:shrink-0"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25 transition group-hover:rotate-90">
              <Plus className="h-4 w-4" aria-hidden />
            </span>
            Post your property
          </Link>
        </div>
      </div>
    </section>
  );
}
