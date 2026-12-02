import type { LucideIcon } from "lucide-react";

type LimelightEmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  dashed?: boolean;
};

export default function LimelightEmptyState({ icon: Icon, title, description, dashed = false }: LimelightEmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center rounded-2xl bg-white px-6 py-12 text-center sm:py-14 ${
        dashed ? "border border-dashed border-slate-300" : "border border-slate-200/90 shadow-sm"
      }`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-8 ring-sky-50/60">
        <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="font-display mt-5 text-lg font-bold text-slate-800">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-500">{description}</p>
    </div>
  );
}
