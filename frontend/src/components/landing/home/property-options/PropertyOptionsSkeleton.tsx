const COLUMN_COUNT = 4;
const ROW_COUNT = 5;

export function PropertyOptionsSkeleton() {
  return (
    <div
      aria-hidden
      className="flex animate-pulse gap-8 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
    >
      {Array.from({ length: COLUMN_COUNT }, (_, column) => (
        <div key={column} className="min-w-56 flex-1 shrink-0">
          <div className="h-5 w-3/4 rounded bg-slate-300" />
          <div className="mt-3 flex flex-col gap-2">
            {Array.from({ length: ROW_COUNT }, (_, row) => (
              <div key={row} className="h-4 w-full rounded bg-slate-200" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
