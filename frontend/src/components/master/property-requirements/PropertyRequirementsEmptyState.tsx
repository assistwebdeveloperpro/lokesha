import { ClipboardList } from "lucide-react";

type PropertyRequirementsEmptyStateProps = {
  isFiltered: boolean;
};

export default function PropertyRequirementsEmptyState({ isFiltered }: PropertyRequirementsEmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-6 py-20 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-8 ring-sky-50/60">
        <ClipboardList className="h-6 w-6 text-sky-600" strokeWidth={1.75} aria-hidden />
      </span>
      <h2 className="font-display mt-6 text-xl font-bold tracking-tight text-slate-800">
        {isFiltered ? "No matching requirements" : "No requirements yet"}
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
        {isFiltered
          ? "Try changing the search or filters to see more requirements."
          : "Requirements appear here when users share them from the property search page."}
      </p>
    </div>
  );
}
