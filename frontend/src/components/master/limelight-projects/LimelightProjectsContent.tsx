"use client";

import { useState } from "react";
import LimelightCategoryTabs, { type LimelightTab } from "./LimelightCategoryTabs";
import LimelightWorkspace from "./LimelightWorkspace";
import { LIMELIGHT_SELECTION, type ProjectSelectionConfig } from "./projectSelectionConfig";

type LimelightProjectsContentProps = {
  config?: ProjectSelectionConfig;
};

export default function LimelightProjectsContent({ config = LIMELIGHT_SELECTION }: LimelightProjectsContentProps) {
  const { pageTitle, pageSubtitle, icon: Icon, showCategoryTabs, fixedCategory, pgConfig } = config;
  const [tab, setTab] = useState<LimelightTab>("residential");
  const isPgTab = tab === "pg" && Boolean(pgConfig);
  const category = tab === "pg" ? undefined : tab;

  return (
    <div className="w-full space-y-6 px-1 py-0 sm:space-y-8 sm:px-6 lg:px-6">
      <header className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white via-slate-50/80 to-sky-50/60 p-4 shadow-sm sm:rounded-none sm:border-0 sm:bg-none sm:p-0 sm:shadow-none">
        <div className="relative flex items-center gap-3 sm:gap-4">
          <span className="bg-linear-to-r-navy-blue flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md sm:h-10 sm:w-10 sm:rounded-xl">
            <Icon className="h-6 w-6 sm:h-5 sm:w-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-lg font-bold leading-tight text-slate-800 sm:text-xl">{pageTitle}</h1>
            <p className="mt-0.5 text-xs leading-snug text-slate-500 sm:text-sm">{pageSubtitle}</p>
          </div>
        </div>
      </header>

      {showCategoryTabs ? <LimelightCategoryTabs value={tab} onChange={setTab} showPg={Boolean(pgConfig)} /> : null}

      <LimelightWorkspace
        key={showCategoryTabs ? tab : "all"}
        config={isPgTab && pgConfig ? pgConfig : config}
        category={showCategoryTabs ? category : fixedCategory}
      />
    </div>
  );
}
