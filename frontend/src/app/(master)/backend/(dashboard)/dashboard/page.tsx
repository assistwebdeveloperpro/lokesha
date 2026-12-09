import { LayoutDashboard } from "lucide-react";

export default function MasterDashboardPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col px-0 py-0 sm:px-6">
      <header className="flex min-w-0 items-center gap-3">
        <span className="bg-linear-to-r-navy-blue flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-md sm:h-11 sm:w-11">
          <LayoutDashboard className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0">
          <h1 className="font-display truncate text-lg font-bold text-slate-800 lg:text-xl">Dashboard</h1>
          <p className="truncate text-xs text-slate-500 sm:text-sm">This page is under construction.</p>
        </div>
      </header>
    </div>
  );
}
