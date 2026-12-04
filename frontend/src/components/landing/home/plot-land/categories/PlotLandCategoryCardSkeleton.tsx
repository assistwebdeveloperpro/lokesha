export function PlotLandCategoryCardSkeleton() {
  return (
    <div
      aria-hidden
      className="block overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200"
    >
      <div className="aspect-4/3 w-full animate-pulse bg-slate-200 motion-reduce:animate-none" />
      <div className="px-4 py-3.5">
        <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
      </div>
    </div>
  );
}
