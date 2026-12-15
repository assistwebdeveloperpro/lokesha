import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { SitemapLink } from "@/lib/sitemap/sitemapLinks";

type SitemapLinkCardProps = {
  id: string;
  title: string;
  links: SitemapLink[];
  viewAllHref: string;
  viewAllLabel: string;
};

const PREVIEW_SIZE = 6;

export function SitemapLinkCard({
  id,
  title,
  links,
  viewAllHref,
  viewAllLabel,
}: SitemapLinkCardProps) {
  const preview = links.slice(0, PREVIEW_SIZE);
  const hasMore = links.length > PREVIEW_SIZE;

  return (
    <article
      id={id}
      aria-labelledby={`${id}-heading`}
      className="flex scroll-mt-28 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md"
    >
      <h3
        id={`${id}-heading`}
        className="flex items-center gap-2 text-base font-semibold text-navy-blue"
      >
        <span className="h-5 w-1 rounded-full bg-sky-500" aria-hidden />
        {title}
      </h3>

      <ul className="mt-4 flex-1 space-y-1 text-sm">
        {preview.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-slate-600 transition hover:bg-sky-50 hover:text-sky-700"
            >
              <span className="flex items-center gap-1.5">
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-sky-300 transition group-hover:text-sky-500"
                  aria-hidden
                />
                {link.label}
              </span>
              {link.count !== undefined && (
                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                  {link.count.toLocaleString("en-IN")}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      {hasMore && (
        <Link
          href={viewAllHref}
          className="mt-4 inline-flex items-center gap-1.5 border-t border-slate-100 pt-3 text-sm font-semibold text-sky-600 transition hover:text-sky-800"
        >
          {viewAllLabel}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </article>
  );
}
