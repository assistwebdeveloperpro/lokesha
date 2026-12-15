import { BellRing, FileText, Handshake, SearchCheck, type LucideIcon } from "lucide-react";

type ProcessStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Share your requirement",
    description: "Fill in the city, locality, budget and property type you are looking for.",
    icon: FileText,
  },
  {
    title: "We find the best matches",
    description: "Our team matches your requirement with verified sellers and listings.",
    icon: SearchCheck,
  },
  {
    title: "Get notified",
    description: "Receive updates on matching properties by email, WhatsApp or call.",
    icon: BellRing,
  },
  {
    title: "Connect and close the deal",
    description: "Talk to the sellers directly and shortlist the property that suits you.",
    icon: Handshake,
  },
];

export function RequirementProcessSection() {
  return (
    <aside
      aria-labelledby="requirement-process-title"
      className="relative min-w-0 overflow-hidden rounded-3xl bg-linear-to-r-navy-blue p-6 shadow-xl shadow-slate-900/20 sm:p-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.35),transparent_60%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full border-28 border-white/5"
        aria-hidden
      />
      <div className="relative">
        <h2 id="requirement-process-title" className="text-xl font-bold text-white sm:text-2xl">
          How it works
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-sky-100">
          Four simple steps from sharing your requirement to finding your property.
        </p>

        <ol className="mt-8 space-y-4">
          {PROCESS_STEPS.map(({ title, description, icon: Icon }, index) => (
            <li
              key={title}
              className="flex items-start gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/10 backdrop-blur-sm"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-sky-500 to-sky-400 text-white shadow-lg shadow-sky-500/30">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="block min-w-0">
                <span className="block text-xs font-semibold tracking-wide text-sky-200 uppercase">
                  Step {index + 1}
                </span>
                <span className="mt-1 block text-sm font-semibold text-white">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-sky-100">{description}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
