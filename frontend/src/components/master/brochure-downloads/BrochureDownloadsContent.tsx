"use client";

import { FileDown } from "lucide-react";
import ListPagination from "@/components/shared/ui/ListPagination";
import BrochureDownloadsEmptyState from "./BrochureDownloadsEmptyState";
import BrochureDownloadsTable from "./BrochureDownloadsTable";
import BrochureDownloadsTableSkeleton from "./BrochureDownloadsTableSkeleton";
import { BROCHURE_DOWNLOADS_PAGE_SIZE } from "./brochureDownloadsShared";
import { useBrochureDownloads } from "./useBrochureDownloads";

export default function BrochureDownloadsContent() {
  const { downloads, total, page, isLoading, error, changePage, reload } = useBrochureDownloads();

  return (
    <div className="w-full px-1 py-0 sm:px-6 lg:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="bg-linear-to-r-navy-blue flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-md">
            <FileDown className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div>
            <h1 className="font-display text-lg font-bold text-slate-800 sm:text-xl">Brochure Downloads</h1>
            <p className="text-xs text-slate-500 sm:text-sm">Manage and track users who have downloaded property brochures.</p>
          </div>
        </div>
        {!isLoading && !error ? (
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1.5 text-sm font-semibold text-sky-700 ring-1 ring-sky-200">
            {total} {total === 1 ? "download" : "downloads"}
          </span>
        ) : null}
      </header>

      <section className="mt-6" aria-live="polite">
        {isLoading ? (
          <BrochureDownloadsTableSkeleton />
        ) : error ? (
          <div className="flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-6 py-14 text-center shadow-sm">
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
        ) : downloads.length === 0 ? (
          <BrochureDownloadsEmptyState />
        ) : (
          <>
            <BrochureDownloadsTable downloads={downloads} page={page} />
            <ListPagination page={page} pageSize={BROCHURE_DOWNLOADS_PAGE_SIZE} total={total} onPageChange={changePage} />
          </>
        )}
      </section>
    </div>
  );
}
