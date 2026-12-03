"use client";

import { BedDouble, Building2, Store, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LimelightPropertyCategory } from "@/services/master/adminLimelightProjects.service";

export type LimelightTab = LimelightPropertyCategory | "pg";

type LimelightCategoryTabsProps = {
  value: LimelightTab;
  onChange: (tab: LimelightTab) => void;
  showPg?: boolean;
};

const TABS: { value: LimelightTab; label: string; icon: LucideIcon }[] = [
  { value: "residential", label: "Residential", icon: Building2 },
  { value: "commercial", label: "Commercial", icon: Store },
  { value: "pg", label: "PG/Co-living", icon: BedDouble },
];

export default function LimelightCategoryTabs({ value, onChange, showPg = false }: LimelightCategoryTabsProps) {
  const tabs = showPg ? TABS : TABS.filter((tab) => tab.value !== "pg");

  return (
    <div
      role="tablist"
      aria-label="Property category"
      className={cn(
        "grid w-full gap-1 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm sm:inline-grid sm:w-auto",
        showPg ? "grid-cols-3" : "grid-cols-2",
      )}
    >
      {tabs.map(({ value: tab, label, icon: Icon }) => {
        const isActive = tab === value;

        return (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`limelight-tab-${tab}`}
            aria-selected={isActive}
            aria-controls="limelight-category-panel"
            onClick={() => onChange(tab)}
            className={cn(
              "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold transition sm:min-h-10 sm:min-w-44 sm:px-6",
              isActive
                ? "bg-linear-to-r-navy-blue text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
            )}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </button>
        );
      })}
    </div>
  );
}
