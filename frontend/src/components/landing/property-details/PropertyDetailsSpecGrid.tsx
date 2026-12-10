import { cn } from "@/lib/utils";
import { PropertyDetailsReraIdValue } from "./PropertyDetailsReraIdValue";
import type { PropertyDetailsSpecRow } from "./propertyDetails.types";

type PropertyDetailsSpecGridProps = {
  rows: PropertyDetailsSpecRow[];
  columns?: 1 | 2;
};

export function PropertyDetailsSpecGrid({ rows, columns = 2 }: PropertyDetailsSpecGridProps) {
  const gridClass =
    columns === 1
      ? "grid grid-cols-1 gap-2.5"
      : "grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3";

  return (
    <dl className={gridClass}>
      {rows.map((row) => (
        <div
          key={row.label}
          className="group relative overflow-hidden rounded-lg border border-slate-200/80 bg-linear-to-br from-slate-50 to-white px-4 py-3 transition-colors hover:border-sky-200 hover:from-sky-50/60"
        >
          <span
            className="absolute inset-y-0 left-0 w-1 bg-sky-500/70 transition-colors group-hover:bg-sky-600"
            aria-hidden
          />
          <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {row.label}
          </dt>
          <dd
            className={cn(
              "mt-1 font-semibold text-black",
              row.label === "Rera Id" ? "text-small" : "text-sm sm:text-[15px]",
            )}
          >
            {row.label === "Rera Id" ? (
              <PropertyDetailsReraIdValue value={row.value} />
            ) : (
              <>
                {row.value}
                {row.unit ? (
                  <span className="ml-1 text-xs font-semibold text-sky-700 sm:text-sm">{row.unit}</span>
                ) : null}
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
