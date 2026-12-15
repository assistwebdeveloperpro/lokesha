import { RequirementFormSection } from "./RequirementFormSection";

export function RequirementContent() {
  return (
    <div className="relative w-full flex-1 overflow-hidden bg-linear-to-br from-sky-100 via-sky-50 to-sky-100">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(14,165,233,0.18)_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-sky-300/40 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-28 h-96 w-96 rounded-full border-40 border-sky-200/60"
        aria-hidden
      />
      <RequirementFormSection />
    </div>
  );
}
