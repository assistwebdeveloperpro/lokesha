export function TopLocalityCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex h-full animate-pulse flex-col items-start gap-2 rounded-2xl bg-white p-4 ring-1 ring-slate-200"
    >
      <div className="h-11 w-11 shrink-0 rounded-xl bg-slate-200" />
      <div className="h-4 w-3/5 rounded bg-slate-300" />
      <div className="h-3 w-2/5 rounded bg-slate-200" />
    </div>
  );
}
