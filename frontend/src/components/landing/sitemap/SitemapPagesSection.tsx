import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITEMAP_PAGE_GROUPS } from "@/lib/sitemap/sitemapPages";

export function SitemapPagesSection() {
  return (
    <section
      id="pages"
      aria-labelledby="sitemap-pages-heading"
      className="w-full scroll-mt-28"
    >
      <h2
        id="sitemap-pages-heading"
        className="text-xl font-bold text-navy-blue sm:text-2xl"
      >
        <span className="text-sky-500">Pages</span>
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SITEMAP_PAGE_GROUPS.map((group) => (
          <article
            key={group.title}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md"
          >
            <h3 className="flex items-center gap-2 text-base font-semibold text-navy-blue">
              <span className="h-5 w-1 rounded-full bg-sky-500" aria-hidden />
              {group.title}
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {group.pages.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="group flex items-start gap-1.5 rounded-md px-2 py-1.5 transition hover:bg-sky-50"
                  >
                    <ChevronRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300 transition group-hover:text-sky-500"
                      aria-hidden
                    />
                    <span className="min-w-0">
                      <span className="block font-medium text-slate-700 transition group-hover:text-sky-700">
                        {page.label}
                      </span>
                      <span className="block text-xs text-slate-500">
                        {page.description}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
