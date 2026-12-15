const FIELD_COUNT = 3;
const STAR_COUNT = 5;

function FieldSkeleton() {
  return (
    <div>
      <div className="h-4 w-24 rounded bg-slate-200" />
      <div className="mt-3 h-5 w-2/3 rounded bg-slate-100" />
      <div className="mt-3 h-px w-full bg-slate-200" />
    </div>
  );
}

export function ReviewSkeleton() {
  return (
    <section
      className="relative w-full animate-pulse overflow-hidden border-b border-sky-200 bg-linear-to-br from-sky-100 via-sky-50 to-sky-100 px-3 py-10 sm:px-6 lg:py-16"
      aria-busy
    >
      <div className="relative mx-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/10 ring-1 ring-sky-100 sm:p-7">
        <div className="h-8 w-64 max-w-full rounded bg-slate-200 sm:h-9" />
        <div className="mt-2 h-4 w-3/4 rounded bg-slate-100" />

        <div className="mt-5 h-5 w-28 rounded bg-slate-200" />
        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: STAR_COUNT }, (_, index) => (
            <div key={index} className="h-9 w-9 rounded bg-slate-200 sm:h-10 sm:w-10" />
          ))}
        </div>

        <div className="mt-6 space-y-5">
          {Array.from({ length: FIELD_COUNT }, (_, index) => (
            <FieldSkeleton key={index} />
          ))}
          <div>
            <div className="h-4 w-32 rounded bg-slate-200" />
            <div className="mt-3 h-28 w-full rounded bg-slate-100" />
            <div className="mt-3 h-px w-full bg-slate-200" />
          </div>
        </div>

        <div className="mt-6 h-11 w-full rounded-xl bg-slate-200" />
      </div>
    </section>
  );
}
