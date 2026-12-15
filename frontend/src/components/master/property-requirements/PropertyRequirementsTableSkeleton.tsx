import { REQUIREMENT_COLUMNS, REQUIREMENT_GRID_CLASS, REQUIREMENT_TABLE_MIN_WIDTH_CLASS } from "./propertyRequirementsShared";

const SKELETON_ROW_COUNT = 6;

const bar = "animate-pulse rounded bg-slate-200/80";

function UserSkeleton() {
  return (
    <div className="flex items-start gap-3">
      <span className="h-10 w-10 shrink-0 animate-pulse rounded-2xl bg-slate-200/80" />
      <div className="min-w-0 flex-1 space-y-2">
        <div className={`${bar} h-4 w-3/4`} />
        <div className="flex items-center gap-2">
          <span className={`${bar} h-5 w-5 shrink-0 rounded-full`} />
          <div className={`${bar} h-3 w-1/2`} />
        </div>
        <div className="flex items-center gap-2">
          <span className={`${bar} h-5 w-5 shrink-0 rounded-full`} />
          <div className={`${bar} h-3 w-2/3`} />
        </div>
      </div>
    </div>
  );
}

function SkeletonRow() {
  return (
    <li className={`border-b border-slate-100 px-6 py-5 last:border-b-0 ${REQUIREMENT_GRID_CLASS}`}>
      <UserSkeleton />
      <div className="space-y-2">
        <div className={`${bar} h-3 w-full`} />
        <div className={`${bar} h-3 w-5/6`} />
        <div className={`${bar} h-3 w-2/3`} />
      </div>
      <div className={`${bar} h-5 w-14 rounded-md`} />
      <div className={`${bar} h-4 w-20`} />
      <div className={`${bar} h-5 w-24 rounded-md`} />
      <div className={`${bar} h-4 w-12`} />
      <div className={`${bar} h-4 w-24`} />
      <div className={`${bar} h-4 w-28`} />
      <div className={`${bar} h-4 w-24`} />
      <div className={`${bar} h-4 w-28`} />
      <div className={`${bar} h-4 w-16`} />
      <div className={`${bar} h-5 w-28 rounded-md`} />
      <div className="space-y-2">
        <div className={`${bar} h-4 w-16`} />
        <div className={`${bar} h-3 w-24`} />
      </div>
    </li>
  );
}

function SkeletonCard() {
  return (
    <li className="space-y-2.5 rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 bg-white p-3 shadow-md shadow-slate-200/70">
      <div className="flex items-center gap-2.5">
        <span className="h-9 w-9 shrink-0 animate-pulse rounded-xl bg-slate-200/80" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className={`${bar} h-3.5 w-1/2`} />
          <div className={`${bar} h-3 w-1/4`} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[false, false, true, true, true, false, false, false, false].map((isWide, index) => (
          <div
            key={index}
            className={`space-y-2 rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-200/70 ${isWide ? "col-span-2" : ""}`}
          >
            <div className={`${bar} h-2.5 w-12`} />
            <div className={`${bar} h-3 w-3/4`} />
          </div>
        ))}
      </div>
    </li>
  );
}

export default function PropertyRequirementsTableSkeleton() {
  return (
    <div aria-busy>
      <div className="hidden overflow-x-auto rounded-2xl border border-slate-200/90 scrollbar-hidden bg-white shadow-sm lg:block">
        <div className={REQUIREMENT_TABLE_MIN_WIDTH_CLASS}>
          <div
            className={`border-b border-slate-200 bg-slate-50 px-6 py-2.5 text-xs font-bold tracking-wide text-slate-600 ${REQUIREMENT_GRID_CLASS}`}
            aria-hidden
          >
            {REQUIREMENT_COLUMNS.map((column) => (
              <span key={column}>{column}</span>
            ))}
          </div>
          <ul aria-hidden>
            {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
              <SkeletonRow key={index} />
            ))}
          </ul>
        </div>
      </div>

      <ul className="space-y-3 lg:hidden" aria-hidden>
        {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </ul>
    </div>
  );
}
