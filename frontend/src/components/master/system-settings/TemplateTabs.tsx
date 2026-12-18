"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MessageCircle, MessageSquareText } from "lucide-react";

const BASE_PATH = "/backend/system-settings/standard-templates";

const TABS = [
  { label: "Email Template", href: `${BASE_PATH}/email-templates`, Icon: Mail },
  { label: "Whatsapp Template", href: `${BASE_PATH}/whatsapp-templates`, Icon: MessageCircle },
  { label: "SMS Template", href: `${BASE_PATH}/sms-templates`, Icon: MessageSquareText },
];

export default function TemplateTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Template channels" className="scrollbar-none flex w-full gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-slate-100/80 p-1 sm:w-fit">
      {TABS.map(({ label, href, Icon }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-3.5 text-sm font-semibold transition sm:flex-none sm:px-6 ${
              isActive ? "bg-white text-sky-800 shadow-sm ring-1 ring-slate-200" : "text-slate-800 hover:bg-white/60 hover:text-slate-950"
            }`}
          >
            <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-sky-700" : "text-slate-500"}`} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
