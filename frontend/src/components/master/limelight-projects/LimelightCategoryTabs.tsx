"use client";

import { BedDouble, Building2, LandPlot, Store, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LimelightPropertyCategory } from "@/services/master/adminLimelightProjects.service";

export type LimelightTab = LimelightPropertyCategory | "pg" | "plot-land";

type LimelightCategoryTabsProps = {
  value: LimelightTab;
  tabs: LimelightTab[];
  onChange: (tab: LimelightTab) => void;
};

const TAB_DETAILS: Record<LimelightTab, { label: string; icon: LucideIcon }> = {
  residential: { label: "Residential", icon: Building2 },
  commercial: { label: "Commercial", icon: Store },
  pg: { label: "PG/Co-living", icon: BedDouble },
  "plot-land": { label: "Plots/Lands", icon: LandPlot },
};

// Two columns on phones when there are four tabs, so the labels never get squeezed
const TAB_GRID_COLUMNS: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

export default function LimelightCategoryTabs({ value, tabs, onChange }: LimelightCategoryTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Property category"
      className={cn(
        "grid w-full gap-1 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm sm:inline-grid sm:w-auto",
        TAB_GRID_COLUMNS[tabs.length] ?? "grid-cols-2",
      )}
    >
      {tabs.map((tab) => {
        const { label, icon: Icon } = TAB_DETAILS[tab];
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
