import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXPLORE_PROPERTIES_HREF } from "@/lib/property-search-url/buildLandingUrl";

export function ContactCtaSection() {
  return (
    <section aria-labelledby="contact-cta-title" className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 pb-10 sm:px-6 lg:px-8 lg:pb-16">
        <div className="relative overflow-hidden rounded-3xl border border-sky-100 bg-linear-to-r from-sky-50 via-white to-sky-100 px-5 py-8 text-center shadow-xl shadow-sky-900/10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:text-left">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.35),transparent_60%)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -top-10 right-1/3 h-28 w-28 rounded-full border-18 border-sky-400/10"
            aria-hidden
          />
          <div className="relative max-w-2xl">
            <h2 id="contact-cta-title" className="text-xl font-bold text-navy-blue sm:text-2xl">
              Ready to find your place?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-base">
              Browse fresh listings from verified owners and builders across your city.
            </p>
          </div>
          <Link
            href={EXPLORE_PROPERTIES_HREF}
            className="group relative mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-blue px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-navy-sidebar-active lg:mt-0 lg:shrink-0"
          >
            Explore properties
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
