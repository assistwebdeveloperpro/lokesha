import { pluralizeProjects } from "./limelightShared";

type LimelightSelectionBarProps = {
  count: number;
  itemName?: string;
  addLabel: string;
  isAdding: boolean;
  onAdd: () => void;
  onClear: () => void;
};

export default function LimelightSelectionBar({
  count,
  itemName,
  addLabel,
  isAdding,
  onAdd,
  onClear,
}: LimelightSelectionBarProps) {
  if (count === 0) return null;

  return (
    <div
      role="region"
      aria-label={`Selected ${itemName ?? "project"}s`}
      className="sticky bottom-3 z-20 mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:bottom-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4 sm:py-3"
    >
      <p className="px-1 text-sm font-semibold text-slate-800" aria-live="polite">
        {pluralizeProjects(count, itemName)} selected
      </p>
      <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
        <button
          type="button"
          onClick={onClear}
          disabled={isAdding}
          className="min-h-11 cursor-pointer rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-10"
        >
          <span className="sm:hidden">Clear</span>
          <span className="hidden sm:inline">Clear Selection</span>
        </button>
        <button
          type="button"
          onClick={onAdd}
          disabled={isAdding}
          className="bg-linear-to-r-navy-blue min-h-11 cursor-pointer rounded-xl px-5 text-sm font-semibold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-10"
        >
          <span className="sm:hidden">Add Selected</span>
          <span className="hidden sm:inline">{addLabel}</span>
        </button>
      </div>
    </div>
  );
}
