import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SitemapLink } from "@/lib/sitemap/sitemapLinks";
import { SITEMAP_SAMPLE_SIZE } from "@/lib/sitemap/sitemapSections";
import { SitemapLinkList } from "./SitemapLinkList";
import { SitemapSectionHeading } from "./SitemapSectionHeading";

type SitemapLinkBlockProps = {
  id: string;
  title: string;
  links: SitemapLink[];
  viewAllHref: string;
  viewAllLabel: string;
  total?: number;
};

export function SitemapLinkBlock({
  id,
  title,
  links,
  viewAllHref,
  viewAllLabel,
  total = links.length,
}: SitemapLinkBlockProps) {
  if (links.length === 0) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-28"
    >
      <SitemapSectionHeading id={`${id}-heading`} title={title} />

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md">
        <SitemapLinkList links={links.slice(0, SITEMAP_SAMPLE_SIZE)} />

        {total > SITEMAP_SAMPLE_SIZE && (
          <Link
            href={viewAllHref}
            className="mt-4 inline-flex items-center gap-1.5 border-t border-slate-100 pt-3 text-sm font-semibold text-sky-600 transition hover:text-sky-800"
          >
            {viewAllLabel}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </div>
    </section>
  );
}
