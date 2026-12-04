"use client";

import { Building2, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PublicSearchListing } from "@/components/landing/property-search/property-list/publicSearchListing.types";
import {
  buildLimelightDetailsHref,
  formatLimelightLocation,
  formatLimelightPrice,
} from "../limelight-projects/limelightFormat";

type RecentlyAddedCardProps = {
  project: PublicSearchListing;
  isPriority?: boolean;
};

export function RecentlyAddedCard({ project, isPriority = false }: RecentlyAddedCardProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const location = formatLimelightLocation(project);
  const showImage = project.imageUrl && !hasImageError;

  return (
    <Link
      href={buildLimelightDetailsHref(project)}
      aria-label={`View details of ${project.title}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-blue motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden bg-slate-100 sm:aspect-video">
        {showImage ? (
          <Image
            src={project.imageUrl as string}
            alt={`${project.title} project`}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 85vw"
            priority={isPriority}
            onError={() => setHasImageError(true)}
            className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            <Building2 className="h-10 w-10" aria-hidden />
          </div>
        )}

        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-slate-950/40 to-transparent"
        />
      
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="min-w-0">
          <h3 className="font-display truncate text-lg font-bold leading-snug text-slate-900">{project.title}</h3>
          <p className="mt-0.5 truncate text-sm font-medium text-slate-500">{project.builderName ?? project.listerName ?? "Lokesha"}</p>
        </div>

        <div className="h-px w-full bg-gray-100" aria-hidden />

        <p className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <MapPin className="h-4 w-4 shrink-0 text-sky-600" aria-hidden />
          <span className="truncate">{location || "Location not available"}</span>
        </p>

        <div className="mt-auto flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p className="min-w-0 truncate text-base font-bold text-navy-blue">{project.categoryLabel || "—"}</p>
          <p className="font-display shrink-0 text-base font-bold text-navy-blue sm:max-w-[55%] sm:truncate">
            {formatLimelightPrice(project)}
          </p>
        </div>
      </div>
    </Link>
  );
}
