import Link from "next/link";

type CitySnapshotStatCardProps = {
  value: number;
  label: string;
  href: string;
};

const numberFormatter = new Intl.NumberFormat("en-IN");

export function CitySnapshotStatCard({ value, label, href }: CitySnapshotStatCardProps) {
  return (
    <Link
      href={href}
      className="flex h-full flex-col justify-between gap-2 rounded-2xl bg-white p-4 ring-1 ring-slate-200 transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover hover:ring-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-blue motion-reduce:transition-none sm:p-5"
    >
      <span className="font-display text-2xl font-bold text-sky-600 sm:text-3xl">
        {numberFormatter.format(value)}
      </span>
      <span className="text-xs font-semibold text-slate-700 sm:text-sm">{label}</span>
    </Link>
  );
}
