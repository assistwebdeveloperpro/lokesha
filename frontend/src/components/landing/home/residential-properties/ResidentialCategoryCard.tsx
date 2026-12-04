"use client";

import { Building2, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import type { ResidentialCategory } from "./residentialCategories";

type ResidentialCategoryCardProps = {
  category: ResidentialCategory;
  href: string;
  propertyCount?: number;
  isChecking?: boolean;
  onSelect?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function ResidentialCategoryCard({
  category,
  href,
  propertyCount,
  isChecking = false,
  onSelect,
}: ResidentialCategoryCardProps) {
  return (
    <Link
      href={href}
      onClick={onSelect}
      aria-busy={isChecking}
      className="group block overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 transition duration-300 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-blue motion-reduce:transition-none"
    >
      <div className="relative aspect-4/3 w-full animate-pulse overflow-hidden bg-slate-200 has-[img]:animate-none">
        <Image
          src={category.imageSrc}
          alt={category.title}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 75vw"
          className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        {isChecking && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40">
            <Loader2 className="h-6 w-6 animate-spin text-white" aria-hidden />
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <h3 className="truncate whitespace-nowrap text-sm font-semibold text-slate-800 sm:text-base">
          {category.title}
        </h3>
        {propertyCount !== undefined && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sky-400 py-1 pr-3 pl-2 text-xs font-semibold text-white shadow-sm shadow-sky-500/30 transition group-hover:shadow-md group-hover:shadow-sky-500/40 motion-reduce:transition-none">
            <Building2 className="h-3.5 w-3.5" aria-hidden />
            <span className="tabular-nums">{propertyCount}</span>
            {propertyCount === 1 ? "Property" : "Properties"}
          </span>
        )}
      </div>
    </Link>
  );
}
