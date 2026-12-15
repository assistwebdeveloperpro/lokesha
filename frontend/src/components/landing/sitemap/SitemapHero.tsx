import Link from "next/link";
import { ChevronRight, Home, Map as MapIcon } from "lucide-react";

export type SitemapCrumb = {
  label: string;
  href?: string;
};

type SitemapHeroProps = {
  title: string;
  description: string;
  breadcrumbs: SitemapCrumb[];
};

function splitTitle(title: string) {
  const words = title.trim().split(" ");
  if (words.length < 2) return { lead: "", accent: title };
  return { lead: words.slice(0, -1).join(" "), accent: words[words.length - 1] };
}

function TreeIllustration() {
  return (
    <svg viewBox="0 0 280 220" fill="none" className="h-full w-full" aria-hidden>
      <g stroke="#7dd3fc" strokeWidth="1.5" strokeDasharray="4 5">
        <path d="M140 52 V92" />
        <path d="M140 92 H60 V132" />
        <path d="M140 92 V132" />
        <path d="M140 92 H220 V132" />
        <path d="M60 164 V184" />
        <path d="M220 164 V184" />
      </g>
      <rect x="100" y="14" width="80" height="38" rx="12" fill="#0ea5e9" />
      <rect x="116" y="29" width="48" height="8" rx="4" fill="white" />
      {[20, 100, 180].map((x) => (
        <g key={x}>
          <rect x={x} y="132" width="80" height="32" rx="10" fill="white" stroke="#bae6fd" />
          <rect x={x + 16} y="144" width="48" height="8" rx="4" fill="#38bdf8" fillOpacity="0.6" />
        </g>
      ))}
      {[28, 188].map((x) => (
        <g key={x}>
          <rect x={x} y="184" width="64" height="24" rx="8" fill="white" stroke="#e0f2fe" />
          <rect x={x + 14} y="193" width="36" height="6" rx="3" fill="#7dd3fc" fillOpacity="0.7" />
        </g>
      ))}
    </svg>
  );
}

export function SitemapHero({ title, description, breadcrumbs }: SitemapHeroProps) {
  const { lead, accent } = splitTitle(title);

  return (
    <section
      aria-labelledby="sitemap-hero-title"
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
        className="pointer-events-none absolute top-1/3 right-[42%] hidden h-4 w-4 rounded-full bg-sky-400/70 lg:block"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-1/4 left-[10%] hidden h-6 w-6 rotate-45 rounded-md border-2 border-sky-400/60 lg:block"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_320px] lg:px-8 lg:py-20">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb">
            <ol className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full bg-white/70 p-1 text-xs font-medium shadow-sm ring-1 ring-sky-200 backdrop-blur sm:text-sm">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-1">
                  {index > 0 && (
                    <ChevronRight className="h-3.5 w-3.5 text-sky-400" aria-hidden />
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-slate-600 transition hover:bg-sky-100 hover:text-sky-700"
                    >
                      {index === 0 && <Home className="h-3.5 w-3.5" aria-hidden />}
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current="page"
                      className="inline-flex items-center rounded-full bg-linear-to-br from-sky-500 to-sky-400 px-3 py-1 font-semibold text-white shadow-md shadow-sky-500/30"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-8 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-sky-500 to-sky-400 text-white shadow-lg shadow-sky-500/30">
              <MapIcon className="h-5 w-5" aria-hidden />
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase shadow-sm ring-1 ring-sky-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-500" aria-hidden />
              Explore Lokesha
            </span>
          </div>

          <h1
            id="sitemap-hero-title"
            className="mt-4 text-2xl leading-tight font-bold text-navy-blue sm:text-3xl lg:text-4xl"
          >
            {lead && `${lead} `}
            <span className="text-sky-500">{accent}</span>
          </h1>
          <span
            className="mt-4 block h-1 w-16 rounded-full bg-linear-to-r from-sky-500 to-sky-300"
            aria-hidden
          />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {description}
          </p>
        </div>

        <div className="mx-auto h-48 w-full max-w-xs rounded-3xl bg-white/60 p-4 shadow-xl shadow-sky-900/5 ring-1 ring-sky-200 backdrop-blur sm:h-56 sm:max-w-sm sm:p-5 lg:mx-0 lg:max-w-none">
          <TreeIllustration />
        </div>
      </div>
    </section>
  );
}
