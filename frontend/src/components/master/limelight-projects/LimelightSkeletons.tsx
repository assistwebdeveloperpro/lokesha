const bar = "animate-pulse rounded bg-slate-200/80";

export const LIMELIGHT_GRID_CLASS = "grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4";

// A single column of tall cards only needs two placeholders
const MOBILE_SKELETON_COUNT = 2;
const HIDE_ON_MOBILE_AFTER = (index: number) => (index >= MOBILE_SKELETON_COUNT ? "hidden sm:block" : "");

// Result cards end with a price and checkbox row, current cards with a price and the move and remove actions
function ProjectCardSkeleton({ hasCheckbox = false, className = "" }: { hasCheckbox?: boolean; className?: string }) {
  return (
    <li
      aria-hidden
      className={`overflow-hidden rounded-2xl bg-white shadow-sm ${hasCheckbox ? "border-2" : "border"} border-slate-200/90 ${className}`}
    >
      <div className={`${bar} aspect-16/10 w-full rounded-none`} />
      <div className="flex flex-col gap-2 p-4">
        <div className={`${bar} h-5 w-3/4`} />
        <div className={`${bar} h-3.5 w-1/2`} />
        <div className={`${bar} h-3.5 w-2/5`} />
        {hasCheckbox ? (
          <div className="flex items-center justify-between pt-1.5">
            <div className={`${bar} h-4 w-28`} />
            <div className={`${bar} h-6 w-6 rounded-md sm:h-5 sm:w-5`} />
          </div>
        ) : (
          <>
            <div className={`${bar} mt-1 h-4 w-28`} />
            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-1.5">
                <div className={`${bar} h-10 w-10 rounded-lg sm:h-9 sm:w-9`} />
                <div className={`${bar} h-10 w-10 rounded-lg sm:h-9 sm:w-9`} />
              </div>
              <div className={`${bar} h-10 w-24 rounded-lg sm:h-9`} />
            </div>
          </>
        )}
      </div>
    </li>
  );
}

export function LimelightResultsSkeleton({ count = 8 }: { count?: number }) {
  return (
    <ul aria-busy="true" aria-label="Loading projects" className={LIMELIGHT_GRID_CLASS}>
      {Array.from({ length: count }, (_, index) => (
        <ProjectCardSkeleton key={index} hasCheckbox className={HIDE_ON_MOBILE_AFTER(index)} />
      ))}
    </ul>
  );
}

export function LimelightEntriesSkeleton({ count = 4 }: { count?: number }) {
  return (
    <ul aria-busy="true" aria-label="Loading Limelight projects" className={LIMELIGHT_GRID_CLASS}>
      {Array.from({ length: count }, (_, index) => (
        <ProjectCardSkeleton key={index} className={HIDE_ON_MOBILE_AFTER(index)} />
      ))}
    </ul>
  );
}
