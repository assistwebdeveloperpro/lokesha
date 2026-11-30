export function CitySnapshotStatCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex h-full animate-pulse flex-col justify-between gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200 sm:p-5"
    >
      <div className="h-8 w-1/3 rounded bg-slate-300" />
      <div className="h-3 w-4/5 rounded bg-slate-200" />
    </div>
  );
}
