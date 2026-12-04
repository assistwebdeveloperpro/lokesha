"use client";

import { useState } from "react";
import LimelightCategoryTabs, { type LimelightTab } from "./LimelightCategoryTabs";
import LimelightWorkspace from "./LimelightWorkspace";
import { LIMELIGHT_SELECTION, type ProjectSelectionConfig } from "./projectSelectionConfig";

type LimelightProjectsContentProps = {
  config?: ProjectSelectionConfig;
};

function resolveTabs({ tabs, pgConfig }: ProjectSelectionConfig): LimelightTab[] {
  if (tabs) return tabs;
  return pgConfig ? ["residential", "commercial", "pg"] : ["residential", "commercial"];
}

export default function LimelightProjectsContent({ config = LIMELIGHT_SELECTION }: LimelightProjectsContentProps) {
  const { pageTitle, pageSubtitle, icon: Icon, showCategoryTabs, fixedCategory, pgConfig, plotLandConfig } = config;
  const tabs = resolveTabs(config);
  const [tab, setTab] = useState<LimelightTab>(tabs[0]);
  const tabConfig = tab === "pg" ? pgConfig : tab === "plot-land" ? plotLandConfig : undefined;
  const category = tab === "pg" || tab === "plot-land" ? undefined : tab;

  return (
    <div className="w-full space-y-6 px-1 py-0 sm:space-y-8 sm:px-6 lg:px-6">
      <header className="relative overflow-hidden p-0">
        <div className="relative grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 sm:gap-x-4 sm:gap-y-0.5">
          <span className="bg-linear-to-r-navy-blue flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-md sm:row-span-2 sm:h-10 sm:w-10">
            <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={1.75} aria-hidden />
          </span>
          <h1 className="font-display min-w-0 text-lg font-bold leading-tight text-slate-800 sm:self-end sm:text-xl">
            {pageTitle}
          </h1>
          <p className="col-span-2 text-xs leading-snug text-slate-500 sm:col-span-1 sm:col-start-2 sm:self-start sm:text-sm">
            {pageSubtitle}
          </p>
        </div>
      </header>

      {showCategoryTabs ? <LimelightCategoryTabs value={tab} tabs={tabs} onChange={setTab} /> : null}

      <LimelightWorkspace
        key={showCategoryTabs ? tab : "all"}
        config={tabConfig ?? config}
        category={showCategoryTabs ? category : fixedCategory}
      />
    </div>
  );
}
