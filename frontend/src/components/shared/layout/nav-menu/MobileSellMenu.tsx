"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SidebarMenuSubCollapsible } from "@/components/shared/ui/sidebar";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { SELL_MENU_LINKS } from "../header-data";

type MobileSellMenuProps = {
  label: string;
  onNavigate: () => void;
};

const LINK_CLASS =
  "flex w-full cursor-pointer items-center gap-2.5 px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-sky-50 hover:text-sky-700";

export default function MobileSellMenu({ label, onNavigate }: MobileSellMenuProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { isLoggedIn } = useAuth();

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left text-sm transition",
          open ? "bg-sky-50 font-semibold text-sky-700" : "text-slate-800 hover:bg-slate-50",
        )}
      >
        {label}
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-200",
            open ? "rotate-180 text-sky-600" : "text-slate-400",
          )}
          aria-hidden
        />
      </button>

      <SidebarMenuSubCollapsible open={open}>
        <ul className="ml-6 divide-y divide-slate-100 border-l-2 border-sky-200 bg-white">
          {SELL_MENU_LINKS.map((link) => {
            const content = (
              <>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" aria-hidden />
                {link.label}
                {link.badge && (
                  <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-white">
                    {link.badge}
                  </span>
                )}
              </>
            );

            return (
              <li key={link.label}>
                {link.requireLogin ? (
                  <button
                    type="button"
                    tabIndex={open ? undefined : -1}
                    onClick={() => {
                      onNavigate();
                      router.push(isLoggedIn ? link.href : "/login");
                    }}
                    className={LINK_CLASS}
                  >
                    {content}
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    tabIndex={open ? undefined : -1}
                    onClick={onNavigate}
                    className={LINK_CLASS}
                  >
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </SidebarMenuSubCollapsible>
    </div>
  );
}
