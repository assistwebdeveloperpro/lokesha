export function RecentlyAddedCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex h-full animate-pulse flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white"
    >
      <div className="aspect-4/3 w-full shrink-0 bg-slate-200 sm:aspect-video" />

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-2">
          <div className="h-5 w-3/5 rounded bg-slate-300" />
          <div className="h-3.5 w-2/5 rounded bg-slate-200" />
        </div>

        <div className="h-px w-full bg-slate-200" />

        <div className="flex items-center gap-2.5">
          <div className="h-4 w-4 shrink-0 rounded bg-slate-200" />
          <div className="h-3.5 w-3/5 rounded bg-slate-200" />
        </div>

        <div className="mt-auto flex flex-col gap-2 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="h-4 w-2/5 rounded bg-slate-200" />
          <div className="h-5 w-1/3 rounded bg-slate-300" />
        </div>
      </div>
    </div>
  );
}
