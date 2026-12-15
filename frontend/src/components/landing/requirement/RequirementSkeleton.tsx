const PROCESS_STEP_COUNT = 4;
const HIGHLIGHT_COUNT = 3;

function FieldSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="h-4 w-24 rounded bg-slate-200" />
      <div className="mt-1.5 h-11 w-full rounded-xl bg-slate-100" />
    </div>
  );
}

function HeroSkeleton() {
  return (
    <div className="w-full border-b border-sky-200 bg-linear-to-br from-sky-100 via-sky-50 to-sky-100 px-3 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mx-auto flex flex-col items-center">
        <div className="h-7 w-44 rounded-full bg-white" />
        <div className="mt-4 h-9 w-72 max-w-full rounded bg-sky-200 sm:h-10 lg:h-12" />
        <div className="mt-4 h-1 w-16 rounded-full bg-sky-300" />
        <div className="mt-4 h-4 w-full max-w-xl rounded bg-sky-200/70" />
        <div className="mt-2 h-4 w-3/4 max-w-md rounded bg-sky-200/70" />
        <div className="mt-6 flex items-center justify-center gap-3 overflow-hidden sm:gap-4">
          {Array.from({ length: HIGHLIGHT_COUNT }, (_, index) => (
            <div key={index} className="h-10 w-48 shrink-0 rounded-full bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProcessSkeleton() {
  return (
    <div className="min-w-0 rounded-3xl bg-slate-800/90 p-6 shadow-xl shadow-slate-900/20 sm:p-8">
      <div className="h-7 w-40 rounded bg-white/20" />
      <div className="mt-3 h-4 w-3/4 rounded bg-white/10" />
      <div className="mt-8 space-y-4">
        {Array.from({ length: PROCESS_STEP_COUNT }, (_, index) => (
          <div key={index} className="flex items-start gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/10">
            <div className="h-12 w-12 shrink-0 rounded-2xl bg-white/20" />
            <div className="min-w-0 flex-1">
              <div className="h-3 w-14 rounded bg-white/20" />
              <div className="mt-2 h-4 w-2/3 rounded bg-white/20" />
              <div className="mt-2 h-4 w-full rounded bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FormSkeleton() {
  return (
    <div className="min-w-0 rounded-3xl border border-sky-100 bg-white p-6 shadow-xl shadow-slate-900/10 sm:p-8">
      <div className="h-8 w-64 max-w-full rounded bg-sky-100" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="flex items-center gap-8 sm:col-span-2">
          <div className="h-5 w-16 rounded bg-slate-200" />
          <div className="h-5 w-16 rounded bg-slate-200" />
        </div>
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton className="sm:col-span-2" />
        <div className="grid gap-5 sm:col-span-2 lg:grid-cols-2">
          <FieldSkeleton />
          <FieldSkeleton />
        </div>
        <div className="sm:col-span-2">
          <div className="h-4 w-40 rounded bg-slate-200" />
          <div className="mt-1.5 h-32 w-full rounded-xl bg-slate-100" />
        </div>
        <div className="h-11 w-full rounded-lg bg-sky-100 sm:w-48" />
      </div>
    </div>
  );
}

export function RequirementSkeleton() {
  return (
    <div aria-hidden className="w-full animate-pulse">
      <HeroSkeleton />
      <div className="w-full py-10 lg:py-16">
        <div className="mx-auto grid w-full max-w-360 gap-6 px-3 sm:px-6 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-8 lg:px-8">
          <ProcessSkeleton />
          <FormSkeleton />
        </div>
      </div>
    </div>
  );
}
