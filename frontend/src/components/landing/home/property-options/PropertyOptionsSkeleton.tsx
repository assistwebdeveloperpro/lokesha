import { SLIDE_COLUMN_CLASS_NAME } from "./propertyOptionsSlider.shared";

const COLUMN_COUNT = 4;
const SLIDE_COLUMN_COUNT = 5;
const ROW_COUNT = 5;

type PropertyOptionsSkeletonProps = {
  isSlide?: boolean;
};

export function PropertyOptionsSkeleton({ isSlide = false }: PropertyOptionsSkeletonProps) {
  const columnCount = isSlide ? SLIDE_COLUMN_COUNT : COLUMN_COUNT;

  return (
    <div
      aria-hidden
      className={`flex animate-pulse overflow-hidden ${isSlide ? "gap-4 px-2 py-3" : "gap-8 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden"}`}
    >
      {Array.from({ length: columnCount }, (_, column) => (
        <div key={column} className={isSlide ? `shrink-0 ${SLIDE_COLUMN_CLASS_NAME}` : "min-w-56 flex-1 shrink-0"}>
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
