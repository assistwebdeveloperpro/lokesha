"use client";

import { BedDouble, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PgTopOwnerListing } from "@/services/landing/pgTopOwners.service";
import { buildLimelightDetailsHref, formatLimelightLocation } from "../../limelight-projects/limelightFormat";
import { PopularDetailRow } from "../../popular-projects/PopularCard";

type PgTopOwnerCardProps = {
  listing: PgTopOwnerListing;
  isPriority?: boolean;
};

export function PgTopOwnerCard({ listing, isPriority = false }: PgTopOwnerCardProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const location = formatLimelightLocation(listing);
  const showImage = listing.imageUrl && !hasImageError;

  return (
    <Link
      href={buildLimelightDetailsHref(listing)}
      aria-label={`View details of ${listing.title}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-blue motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden bg-slate-100">
        {showImage ? (
          <Image
            src={listing.imageUrl as string}
            alt={`${listing.title} PG`}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 85vw"
            priority={isPriority}
            onError={() => setHasImageError(true)}
            className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            <BedDouble className="h-10 w-10" aria-hidden />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display truncate text-lg font-bold leading-snug text-slate-900">{listing.title}</h3>

        <div className="my-4 h-px w-full bg-linear-to-r from-sky-200 via-slate-200 to-transparent" aria-hidden />

        <ul className="space-y-3.5">
          <PopularDetailRow
            icon={BedDouble}
            label="Total PG"
            value={`${listing.totalPg} ${listing.totalPg === 1 ? "PG" : "PGs"}`}
            isHighlighted
          />
          <PopularDetailRow icon={MapPin} label="Area of operation" value={location || "Location not available"} />
        </ul>
      </div>
    </Link>
  );
}
