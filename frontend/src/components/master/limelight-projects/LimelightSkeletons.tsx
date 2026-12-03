const bar = "animate-pulse rounded bg-slate-200/80";

export const LIMELIGHT_GRID_CLASS = "grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4";

// A single column of tall cards only needs two placeholders
const MOBILE_SKELETON_COUNT = 2;
const HIDE_ON_MOBILE_AFTER = (index: number) => (index >= MOBILE_SKELETON_COUNT ? "hidden sm:block" : "");

// Result cards end with a price and checkbox row, current cards with a price and the move and remove actions
type ProjectCardSkeletonProps = { hasCheckbox?: boolean; showPublishedTime?: boolean; className?: string };

function ProjectCardSkeleton({ hasCheckbox = false, showPublishedTime = false, className = "" }: ProjectCardSkeletonProps) {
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
          <div className="relative grid grid-cols-2 items-center gap-3 pr-9 pt-1.5 sm:pr-8">
            <div className={`${bar} h-4 w-28`} />
            {showPublishedTime ? <div className={`${bar} ml-auto h-3 w-16`} /> : null}
            <div className={`${bar} absolute bottom-0 right-0 h-6 w-6 rounded-md sm:h-5 sm:w-5`} />
          </div>
        ) : (
          <>
            <div className="mt-1 grid grid-cols-2 items-center gap-3">
              <div className={`${bar} h-4 w-28`} />
              {showPublishedTime ? <div className={`${bar} ml-auto h-3 w-16`} /> : null}
            </div>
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

type SkeletonListProps = { count?: number; showPublishedTime?: boolean };

export function LimelightResultsSkeleton({ count = 8, showPublishedTime }: SkeletonListProps) {
  return (
    <ul aria-busy="true" aria-label="Loading projects" className={LIMELIGHT_GRID_CLASS}>
      {Array.from({ length: count }, (_, index) => (
        <ProjectCardSkeleton
          key={index}
          hasCheckbox
          showPublishedTime={showPublishedTime}
          className={HIDE_ON_MOBILE_AFTER(index)}
        />
      ))}
    </ul>
  );
}

export function LimelightEntriesSkeleton({ count = 4, showPublishedTime }: SkeletonListProps) {
  return (
    <ul aria-busy="true" aria-label="Loading Limelight projects" className={LIMELIGHT_GRID_CLASS}>
      {Array.from({ length: count }, (_, index) => (
        <ProjectCardSkeleton
          key={index}
          showPublishedTime={showPublishedTime}
          className={HIDE_ON_MOBILE_AFTER(index)}
        />
      ))}
    </ul>
  );
}
