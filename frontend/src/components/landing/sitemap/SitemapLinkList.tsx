import Link from "next/link";
import type { CSSProperties } from "react";
import { ChevronRight } from "lucide-react";
import type { SitemapLink } from "@/lib/sitemap/sitemapLinks";
import { splitIntoColumns } from "@/lib/sitemap/sitemapColumns";

type SitemapLinkListProps = {
  links: SitemapLink[];
  spacious?: boolean;
};

export function SitemapLinkList({ links, spacious = false }: SitemapLinkListProps) {
  const columns = splitIntoColumns(links);

  return (
    <div
      className={`grid grid-cols-1 text-sm md:grid-cols-(--cols) ${
        spacious ? "gap-x-10" : "gap-x-6"
      }`}
      style={{ "--cols": `repeat(${columns.length}, minmax(0, 1fr))` } as CSSProperties}
    >
      {columns.map((column, index) => (
        <ul key={index} className={spacious ? "space-y-2" : "space-y-1"}>
          {column.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`group flex items-center justify-between gap-2 rounded-md px-2 ${
                  spacious ? "py-2.5" : "py-1.5"
                } ${
                  spacious ? "font-medium text-slate-900" : "text-slate-600"
                } transition hover:bg-sky-50 hover:text-sky-700`}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-sky-300 transition group-hover:text-sky-500"
                    aria-hidden
                  />
                  <span className="truncate">{link.label}</span>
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
      ))}
    </div>
  );
}
