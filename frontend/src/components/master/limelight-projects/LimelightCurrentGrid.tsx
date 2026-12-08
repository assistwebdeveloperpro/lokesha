"use client";

import { Save } from "lucide-react";
import LoadingLabel from "@/components/shared/ui/LoadingLabel";
import type { LimelightEntry } from "@/services/master/adminLimelightProjects.service";
import LimelightCurrentCard from "./LimelightCurrentCard";
import LimelightEmptyState from "./LimelightEmptyState";
import { LIMELIGHT_GRID_CLASS, LimelightEntriesSkeleton } from "./LimelightSkeletons";
import { pluralizeProjects } from "./limelightShared";
import type { ProjectSelectionConfig } from "./projectSelectionConfig";
import type { useLimelightEntries } from "./useLimelightEntries";

type LimelightCurrentGridProps = {
  config: ProjectSelectionConfig;
  entriesState: ReturnType<typeof useLimelightEntries>;
  onRequestRemove: (entry: LimelightEntry) => void;
};

export default function LimelightCurrentGrid({ config, entriesState, onRequestRemove }: LimelightCurrentGridProps) {
  const { entries, isLoading, error, isSaving, isOrderChanged, move, saveOrder, reload } = entriesState;
  const { name, currentTitle, icon: Icon } = config;

  return (
    <section
      aria-labelledby="limelight-current-heading"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 shadow-sm"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 border-l-4 border-l-sky-500 bg-white px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-100">
            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="min-w-0">
            <h2
              id="limelight-current-heading"
              className="font-display text-base font-bold leading-tight text-slate-800 lg:text-lg"
            >
              {currentTitle}
            </h2>
            <p className="mt-0.5 text-xs leading-snug text-slate-500 sm:text-sm">
              Use the arrows on each card to set the display order
            </p>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:w-auto sm:justify-end sm:border-t-0 sm:pt-0">
          {!isLoading && !error ? (
            <span className="inline-flex min-w-0 items-center truncate rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 ring-1 ring-sky-200 sm:px-3.5 sm:text-sm">
              {pluralizeProjects(entries.length, config.itemName)}
              <span className="hidden sm:inline">&nbsp;in {name}</span>
            </span>
          ) : null}
          <button
            type="button"
            onClick={saveOrder}
            disabled={!isOrderChanged || isSaving}
            className="bg-linear-to-r-navy-blue ml-auto inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-5 text-sm font-semibold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:ml-0 sm:min-h-10"
          >
            {isSaving ? null : <Save className="h-4 w-4" aria-hidden />}
            <LoadingLabel isLoading={isSaving} loadingText="Saving...">
              Save Order
            </LoadingLabel>
          </button>
        </div>
      </header>

      <div className="p-3 sm:p-6" aria-live="polite">
        {isLoading ? (
          <LimelightEntriesSkeleton showPublishedTime={config.showPublishedTime} />
        ) : error ? (
          <div className="flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-6 py-12 text-center shadow-sm">
            <p className="text-sm font-medium text-red-600" role="alert">
              {error}
            </p>
            <button
              type="button"
              onClick={reload}
              className="bg-linear-to-r-navy-blue mt-5 min-h-10 cursor-pointer rounded-xl px-6 text-sm font-semibold text-white shadow-md"
            >
              Try again
            </button>
          </div>
        ) : entries.length === 0 ? (
          <LimelightEmptyState
            dashed
            icon={Icon}
            title={`Nothing in ${name} yet`}
            description={`Search with the filters above, select ${config.itemName ?? "project"}s and add them here to feature them on the landing page.`}
          />
        ) : (
          <ul className={`${LIMELIGHT_GRID_CLASS} property-filter-list`}>
            {entries.map((entry, index) => (
              <LimelightCurrentCard
                key={entry.projectId}
                entry={entry}
                position={index + 1}
                isFirst={index === 0}
                isLast={index === entries.length - 1}
                onMove={(offset) => move(index, index + offset)}
                onRemove={onRequestRemove}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
