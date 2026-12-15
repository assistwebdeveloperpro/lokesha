function HeroSkeleton() {
  return (
    <section className="w-full border-b border-sky-200 bg-linear-to-br from-sky-100 via-sky-50 to-sky-100">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_320px] lg:px-8 lg:py-20">
        <div>
          <div className="h-9 w-64 max-w-full rounded-full bg-slate-200" />
          <div className="mt-8 flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-slate-200" />
            <div className="h-7 w-36 rounded-full bg-slate-200" />
          </div>
          <div className="mt-4 h-8 w-72 max-w-full rounded bg-slate-200 sm:h-9 lg:h-10" />
          <div className="mt-4 h-1 w-16 rounded-full bg-slate-200" />
          <div className="mt-4 h-4 w-full max-w-2xl rounded bg-slate-100" />
          <div className="mt-2 h-4 w-2/3 max-w-xl rounded bg-slate-100" />
        </div>
        <div className="mx-auto h-48 w-full max-w-xs rounded-3xl bg-white/60 sm:h-56 sm:max-w-sm lg:mx-0 lg:max-w-none" />
      </div>
    </section>
  );
}

function ListBlockSkeleton() {
  return (
    <div>
      <div className="h-7 w-64 max-w-full rounded bg-slate-200" />
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index} className="h-4 w-full rounded bg-slate-100" />
          ))}
        </div>
        <div className="mt-4 h-4 w-32 rounded bg-slate-200" />
      </div>
    </div>
  );
}

function LinkCardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="h-5 w-1 rounded-full bg-slate-200" />
        <div className="h-5 w-44 max-w-full rounded bg-slate-200" />
      </div>
      <div className="mt-4 space-y-2.5">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-4 w-full rounded bg-slate-100" />
        ))}
      </div>
      <div className="mt-4 h-4 w-32 rounded bg-slate-200" />
    </div>
  );
}

function GroupSkeleton() {
  return (
    <div>
      <div className="h-7 w-64 max-w-full rounded bg-slate-200" />
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <LinkCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

function FilterBarSkeleton({ cityCount }: { cityCount: number }) {
  return (
    <div className="grid gap-6 rounded-3xl border border-sky-100 bg-white p-5 shadow-lg shadow-sky-900/5 sm:p-6 lg:grid-cols-[auto_1fr] lg:gap-10">
      <div>
        <div className="mb-3 h-4 w-24 rounded bg-slate-200" />
        <div className="h-11 w-full rounded-2xl bg-slate-100 sm:w-64" />
      </div>
      <div>
        <div className="mb-3 h-4 w-14 rounded bg-slate-200" />
        <div className="flex flex-wrap gap-2.5">
          {Array.from({ length: cityCount }, (_, index) => (
            <div key={index} className="h-9 w-32 rounded-full bg-slate-100" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SitemapSkeleton() {
  return (
    <div className="flex w-full flex-1 animate-pulse flex-col bg-slate-50" aria-busy>
      <HeroSkeleton />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <FilterBarSkeleton cityCount={3} />
        <GroupSkeleton />
        <GroupSkeleton />
        <ListBlockSkeleton />
        <ListBlockSkeleton />
        <div>
          <div className="h-7 w-24 rounded bg-slate-200" />
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <LinkCardSkeleton key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SitemapCitySkeleton() {
  return (
    <div className="flex w-full flex-1 animate-pulse flex-col bg-slate-50" aria-busy>
      <HeroSkeleton />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-8 w-24 rounded-full bg-slate-200" />
          ))}
        </div>
        <GroupSkeleton />
        <GroupSkeleton />
        <ListBlockSkeleton />
      </div>
    </div>
  );
}

function SearchFilterSkeleton() {
  return (
    <div className="grid gap-5 rounded-3xl border border-sky-100 bg-white p-5 shadow-lg shadow-sky-900/5 sm:p-6">
      <div>
        <div className="mb-3 h-4 w-32 rounded bg-slate-200" />
        <div className="h-12 w-full rounded-2xl bg-slate-100 lg:max-w-md" />
      </div>
      <div>
        <div className="mb-3 h-4 w-14 rounded bg-slate-200" />
        <div className="flex flex-wrap gap-2.5">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="h-9 w-20 rounded-full bg-slate-100" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SitemapSectionSkeleton() {
  return (
    <div className="flex w-full flex-1 animate-pulse flex-col bg-slate-50" aria-busy>
      <HeroSkeleton />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <SearchFilterSkeleton />
        <ListBlockSkeleton />
      </div>
    </div>
  );
}
