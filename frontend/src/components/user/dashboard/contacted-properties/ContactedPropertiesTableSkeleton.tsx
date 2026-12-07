import {
  CONTACTED_CELL_CLASS,
  CONTACTED_FULL_CELL_CLASS,
  CONTACTED_HEADER_LAYOUT_CLASS,
  CONTACTED_LIST_CLASS,
  CONTACTED_ROW_CARD_CLASS,
  CONTACTED_ROW_LAYOUT_CLASS,
  CONTACTED_TABLE_COLUMNS,
  CONTACTED_TABLE_MIN_WIDTH_CLASS,
} from "./contactedPropertiesShared";

const SKELETON_ROW_COUNT = 6;

const bar = "animate-pulse rounded bg-slate-200/80";

function SkeletonRow() {
  return (
    <li className={`xl:py-4 ${CONTACTED_ROW_CARD_CLASS} ${CONTACTED_ROW_LAYOUT_CLASS}`}>
      <div
        className={`flex items-start gap-3 border-b border-slate-100 pb-3 xl:border-0 xl:pb-0 ${CONTACTED_FULL_CELL_CLASS}`}
      >
        <span className="h-14 w-14 shrink-0 animate-pulse rounded-2xl bg-slate-200/80" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className={`${bar} h-4 w-4/5`} />
          <div className="flex gap-1.5">
            <div className={`${bar} h-5 w-14 rounded-md`} />
            <div className={`${bar} h-5 w-16 rounded-md`} />
            <div className={`${bar} h-5 w-12 rounded-md`} />
          </div>
          <div className="flex items-center gap-2">
            <span className={`${bar} h-5 w-5 shrink-0 rounded-full`} />
            <div className={`${bar} h-3 w-2/3`} />
          </div>
        </div>
      </div>

      <div className={`space-y-2 ${CONTACTED_CELL_CLASS}`}>
        <div className={`${bar} h-4 w-24 max-w-full`} />
        <div className={`${bar} h-3 w-28 max-w-full`} />
      </div>

      <div className={`space-y-2 ${CONTACTED_CELL_CLASS}`}>
        <div className={`${bar} h-4 w-3/4`} />
        <div className={`${bar} h-5 w-16 rounded-full`} />
        <div className={`${bar} h-3 w-24 max-w-full`} />
      </div>

      <div className={`space-y-2 ${CONTACTED_CELL_CLASS}`}>
        <div className={`${bar} h-4 w-20`} />
        <div className={`${bar} h-3 w-28 max-w-full`} />
      </div>

      <div className={CONTACTED_CELL_CLASS}>
        <div className={`${bar} h-6 w-20 rounded-full`} />
      </div>

      <div className={`${bar} h-9 w-full rounded-xl xl:w-28 ${CONTACTED_FULL_CELL_CLASS}`} />
    </li>
  );
}

export default function ContactedPropertiesTableSkeleton() {
  return (
    <div
      className="scrollbar-hidden xl:overflow-x-auto xl:rounded-2xl xl:border xl:border-slate-200/90 xl:bg-white xl:shadow-sm"
      aria-busy
    >
      <div className={CONTACTED_TABLE_MIN_WIDTH_CLASS}>
        <div
          className={`border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 ${CONTACTED_HEADER_LAYOUT_CLASS}`}
          aria-hidden
        >
          {CONTACTED_TABLE_COLUMNS.map((column) => (
            <span key={column}>{column}</span>
          ))}
        </div>
        <ul aria-hidden className={CONTACTED_LIST_CLASS}>
          {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
            <SkeletonRow key={index} />
          ))}
        </ul>
      </div>
    </div>
  );
}
