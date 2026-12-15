export function BlogsSkeleton() {
  return (
    <section
      className="flex min-h-[60dvh] w-full flex-1 animate-pulse items-center justify-center bg-linear-to-br from-sky-100 via-sky-50 to-sky-100 px-4 py-16 sm:px-6"
      aria-busy
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center">
        <div className="h-4 w-16 rounded bg-slate-200" />
        <div className="mt-3 h-9 w-56 max-w-full rounded bg-slate-200 sm:h-10" />
        <div className="mt-4 h-4 w-full rounded bg-slate-100" />
        <div className="mt-2 h-4 w-5/6 rounded bg-slate-100" />
        <div className="mt-2 h-4 w-2/3 rounded bg-slate-100" />
      </div>
    </section>
  );
}
