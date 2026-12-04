"use client";

import { Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import type { ResidentialCategory } from "./residentialCategories";

type ResidentialCategoryCardProps = {
  category: ResidentialCategory;
  href: string;
  isChecking?: boolean;
  onSelect?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function ResidentialCategoryCard({
  category,
  href,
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
      <h3 className="truncate whitespace-nowrap px-4 py-3.5 text-sm font-semibold text-slate-800 sm:text-base">
        {category.title}
      </h3>
    </Link>
  );
}
