"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const BASE_PATH = "/backend/system-settings/standard-templates";

const TABS = [
  { label: "Email Template", href: `${BASE_PATH}/email-templates` },
  { label: "Whatsapp Template", href: `${BASE_PATH}/whatsapp-templates` },
  { label: "SMS Template", href: `${BASE_PATH}/sms-templates` },
];

export default function TemplateTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Template channels" className="flex w-full gap-1.5 overflow-x-auto rounded-xl border border-gray-100 bg-gray-50 p-1.5 scrollbar-none sm:w-fit sm:gap-3 sm:p-2.5">
      {TABS.map(({ label, href }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex-1 whitespace-nowrap rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition sm:flex-none sm:px-7 sm:py-3 ${
              isActive ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
