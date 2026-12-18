const bar = "animate-pulse rounded bg-slate-200/80";

export function ChannelSwitchesSkeleton() {
  return (
    <div className="flex flex-wrap gap-3" aria-busy aria-hidden>
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="flex min-w-fit flex-1 basis-60 items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <div className="flex items-center gap-3">
            <div className={`${bar} h-9 w-9 rounded-lg`} />
            <div className="space-y-1.5">
              <div className={`${bar} h-3.5 w-16`} />
              <div className={`${bar} h-3 w-28`} />
            </div>
          </div>
          <div className={`${bar} h-6 w-11 rounded-full`} />
        </div>
      ))}
    </div>
  );
}

export function TemplatesPanelSkeleton() {
  return (
    <div className="space-y-4" aria-busy aria-hidden>
      <div className="flex justify-end">
        <div className={`${bar} h-9 w-36 rounded-lg sm:h-11 sm:w-44 sm:rounded-xl`} />
      </div>
      <div className="grid gap-4 xl:grid-cols-[30%_minmax(0,1fr)]">
        <div className="rounded-2xl border border-slate-200/90 bg-white shadow-sm">
          <div className="rounded-t-2xl border-b border-slate-200 bg-slate-50 px-4 py-4 sm:px-5">
            <div className={`${bar} h-7 w-40`} />
          </div>
          <div className="space-y-2 p-4 sm:p-5">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className={`${bar} h-14 w-full rounded-xl`} />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/90 bg-white shadow-sm">
          <div className="flex items-center gap-3 rounded-t-2xl border-b border-slate-200 bg-slate-50 px-4 py-4 sm:px-6">
            <div className={`${bar} h-9 w-9 rounded-lg`} />
            <div className="space-y-1.5">
              <div className={`${bar} h-5 w-36`} />
              <div className={`${bar} h-3 w-24`} />
            </div>
          </div>
          <div className="space-y-6 p-4 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`${bar} h-14 w-full rounded-xl`} />
              <div className={`${bar} h-14 w-full rounded-xl`} />
            </div>
            <div className={`${bar} h-14 w-full rounded-xl`} />
            <div className={`${bar} h-20 w-full rounded-xl`} />
            <div className={`${bar} h-52 w-full rounded-xl`} />
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-100 px-4 py-4 sm:px-6">
            <div className={`${bar} h-11 w-28 rounded-xl`} />
            <div className={`${bar} h-11 w-28 rounded-xl`} />
          </div>
        </div>
      </div>
    </div>
  );
}
