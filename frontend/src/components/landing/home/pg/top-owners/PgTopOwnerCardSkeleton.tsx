import { PopularDetailRowSkeleton } from "../../popular-projects/PopularCardSkeleton";

export function PgTopOwnerCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex h-full animate-pulse flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white"
    >
      <div className="aspect-4/3 w-full shrink-0 bg-slate-200" />

      <div className="flex flex-1 flex-col p-5">
        <div className="h-5 w-3/5 rounded bg-slate-300" />

        <div className="my-4 h-px w-full bg-slate-200" />

        <ul className="space-y-3.5">
          <PopularDetailRowSkeleton />
          <PopularDetailRowSkeleton />
        </ul>
      </div>
    </div>
  );
}
