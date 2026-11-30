import Link from "next/link";
import type { PropertyOption } from "./propertyOptionsContent";

type PropertyOptionsColumnProps = {
  title: string;
  options: PropertyOption[];
};

export function PropertyOptionsColumn({ title, options }: PropertyOptionsColumnProps) {
  return (
    <div className="min-w-max flex-1 shrink-0 whitespace-nowrap">
      <h3 className="text-sm font-semibold text-sky-500 sm:text-base">{title}</h3>
      <ul className="mt-3 flex flex-col gap-2">
        {options.map((option) => (
          <li key={option.label}>
            <Link
              href={option.href}
              className="block rounded text-sm text-slate-700 transition hover:text-sky-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
