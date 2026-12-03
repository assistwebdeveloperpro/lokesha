import { MapPin } from "lucide-react";
import Link from "next/link";
import type { TopLocality } from "@/services/landing/topLocalities.service";

type TopLocalityCardProps = {
  locality: TopLocality;
  href: string;
};

export function TopLocalityCard({ locality, href }: TopLocalityCardProps) {
  const { propertyCount } = locality;

  return (
    <Link
      href={href}
      className="group flex h-full flex-col items-start gap-2 rounded-2xl bg-white p-4 ring-1 ring-slate-200 transition duration-300 hover:shadow-card-hover hover:ring-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-blue motion-reduce:transition-none"
    >
      <span
        className="text-sky-500"
        aria-hidden
      >
        <MapPin className="h-5 w-5" />
      </span>
      <span className="w-full min-w-0 truncate text-sm font-semibold text-slate-800 group-hover:text-sky-600 sm:text-base">
        {locality.locality}
      </span>
      <span className="w-full truncate text-xs font-semibold text-slate-600 sm:text-sm">
        {propertyCount} {propertyCount === 1 ? "property" : "properties"}
      </span>
    </Link>
  );
}
