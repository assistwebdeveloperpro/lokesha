import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { PropertyDetailsBreadcrumb } from "./propertyDetails.types";

type PropertyDetailsBreadcrumbsProps = {
  items: PropertyDetailsBreadcrumb[];
};

export function PropertyDetailsBreadcrumbs({ items }: PropertyDetailsBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="pb-2 pt-1">
      <ol className="flex flex-nowrap items-center gap-1 overflow-x-auto whitespace-nowrap [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden text-xs text-slate-600 sm:text-sm">
        {items.map((crumb, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${crumb.label}-${index}`} className="inline-flex shrink-0 items-center gap-1">
              {index > 0 ? (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
              ) : null}
              {crumb.href && !isLast ? (
                <Link
                  href={crumb.href}
                  className="cursor-pointer font-medium text-slate-500 hover:text-sky-700 hover:underline"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={`font-medium ${isLast ? "text-sky-600" : "text-slate-500"}`}
                >
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
