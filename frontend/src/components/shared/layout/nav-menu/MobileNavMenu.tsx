"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState, useSyncExternalStore } from "react";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import { SidebarMenuSubCollapsible } from "@/components/shared/ui/sidebar";
import { cn } from "@/lib/utils";
import type { BuildMegaMenuColumns } from "./nav-mega-menus";

type MobileNavMenuProps = {
  label: string;
  buildColumns: BuildMegaMenuColumns;
  onNavigate: () => void;
};

const ROW_CLASS =
  "relative flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-sm transition";
const SELECTED_CLASS = "bg-sky-50 font-semibold text-sky-700";
const IDLE_CLASS = "text-slate-800 hover:bg-slate-50";
// Sky bar on the left edge of the selected row
const SELECTED_BAR_CLASS =
  "before:absolute before:inset-y-0 before:-left-0.5 before:w-0.5 before:bg-sky-500";

const subscribeToNothing = () => () => undefined;
const getCurrentUrl = () => `${window.location.pathname}${window.location.search}`;
const getServerUrl = () => "";

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <ChevronDown
      className={cn(
        "h-4 w-4 shrink-0 transition-transform duration-200",
        expanded ? "rotate-180 text-sky-600" : "text-slate-400",
      )}
      aria-hidden
    />
  );
}

export default function MobileNavMenu({ label, buildColumns, onNavigate }: MobileNavMenuProps) {
  const [open, setOpen] = useState(false);
  const [openColumn, setOpenColumn] = useState<string | null>(null);
  const city = useHeaderCity();
  const columns = useMemo(() => buildColumns(city), [buildColumns, city]);

  // The pathname subscription re-renders on navigation so the url snapshot stays current
  usePathname();
  const currentUrl = useSyncExternalStore(subscribeToNothing, getCurrentUrl, getServerUrl);

  const activeColumn = useMemo(
    () =>
      columns.find((column) => column.links.some((link) => link.href === currentUrl))?.title ??
      null,
    [columns, currentUrl],
  );

  // The section holding the current page opens on route change, adjusted while rendering
  const [syncedColumn, setSyncedColumn] = useState<string | null>(null);
  if (syncedColumn !== activeColumn) {
    setSyncedColumn(activeColumn);
    if (activeColumn) {
      setOpen(true);
      setOpenColumn(activeColumn);
    }
  }

  const handleToggle = () => {
    setOpen((prev) => !prev);
    setOpenColumn(null);
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        className={cn(ROW_CLASS, "px-4", open ? SELECTED_CLASS : IDLE_CLASS)}
      >
        {label}
        <Chevron expanded={open} />
      </button>

      <SidebarMenuSubCollapsible open={open}>
        <ul className="ml-6 divide-y divide-slate-100 border-l-2 border-sky-200 bg-slate-50/60">
          {columns.map((column) => {
            const isOpen = open && openColumn === column.title;

            return (
              <li key={column.title}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  tabIndex={open ? undefined : -1}
                  onClick={() => setOpenColumn(isOpen ? null : column.title)}
                  className={cn(
                    ROW_CLASS,
                    "px-4",
                    isOpen ? cn(SELECTED_CLASS, SELECTED_BAR_CLASS) : IDLE_CLASS,
                  )}
                >
                  {column.title}
                  <Chevron expanded={isOpen} />
                </button>

                <SidebarMenuSubCollapsible open={isOpen}>
                  <ul className="ml-6 divide-y divide-slate-100 border-l-2 border-sky-200 bg-white">
                    {column.links.map((link) => {
                      const isActive = link.href === currentUrl;

                      return (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            tabIndex={isOpen ? undefined : -1}
                            onClick={onNavigate}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "group/link relative flex items-center gap-2.5 px-4 py-3 text-sm transition",
                              isActive
                                ? cn(SELECTED_CLASS, SELECTED_BAR_CLASS)
                                : "font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700",
                            )}
                          >
                            <span
                              className={cn(
                                "h-1.5 w-1.5 shrink-0 rounded-full transition",
                                isActive
                                  ? "bg-sky-600"
                                  : "bg-sky-300 group-hover/link:bg-sky-600",
                              )}
                              aria-hidden
                            />
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </SidebarMenuSubCollapsible>
              </li>
            );
          })}
        </ul>
      </SidebarMenuSubCollapsible>
    </div>
  );
}
