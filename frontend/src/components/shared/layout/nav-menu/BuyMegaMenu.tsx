"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import { buildBuyMegaMenuColumns } from "./buy-mega-menu-data";

type BuyMegaMenuProps = {
  onNavigate: () => void;
};

export default function BuyMegaMenu({ onNavigate }: BuyMegaMenuProps) {
  const city = useHeaderCity();
  const columns = useMemo(() => buildBuyMegaMenuColumns(city), [city]);

  return (
    <div
      role="menu"
      aria-label="Buy"
      className="absolute left-0 top-full z-50 w-max max-w-[calc(100vw-3rem)] rounded-b-2xl rounded-tr-2xl border border-gray-300 bg-white p-6 shadow-2xl shadow-slate-900/25"
    >
      <div className="grid grid-cols-[repeat(4,max-content)] gap-x-10">
        {columns.map((column) => (
          <div key={column.title} className="min-w-44">
            <h3 className="border-b-2 border-amber-400 pb-2.5 text-sm font-medium tracking-wide text-navy-blue">
              {column.title}
            </h3>
            <ul className="mt-3 space-y-1">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    role="menuitem"
                    onClick={onNavigate}
                    className="group/link -mx-3 flex items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-slate-700 transition hover:bg-sky-50 hover:text-sky-700"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-sky-500 opacity-0 transition group-hover/link:opacity-100"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
