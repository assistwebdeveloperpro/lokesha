import Link from "next/link";
import type { PropertyOption } from "./propertyOptionsContent";

type PropertyOptionsColumnProps = {
  title: string;
  options: PropertyOption[];
  isSlide?: boolean;
};

const FIT_CLASS_NAME = "min-w-max flex-1 shrink-0 whitespace-nowrap";
const SLIDE_CLASS_NAME = "w-full";

export function PropertyOptionsColumn({ title, options, isSlide = false }: PropertyOptionsColumnProps) {
  return (
    <div className={isSlide ? SLIDE_CLASS_NAME : FIT_CLASS_NAME}>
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
