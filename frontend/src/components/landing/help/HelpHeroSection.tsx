import { Clock, HelpCircle, LifeBuoy, ShieldCheck } from "lucide-react";

const HERO_HIGHLIGHTS = [
  { label: "20 quick answers", icon: HelpCircle },
  { label: "Reply within 1 working day", icon: Clock },
  { label: "Trusted support team", icon: ShieldCheck },
];

export function HelpHeroSection() {
  return (
    <section
      aria-labelledby="help-hero-title"
      className="relative overflow-hidden bg-linear-to-br from-sky-50 via-white to-sky-100"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-sky-200/50 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-32 h-80 w-80 rounded-full bg-sky-100/70 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-360 px-3 py-14 text-center sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase">
          <LifeBuoy className="h-4 w-4" aria-hidden />
          Help Center
        </span>
        <h1
          id="help-hero-title"
          className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-bold text-navy-blue sm:text-4xl lg:text-5xl"
        >
          How can we <span className="text-sky-500">help you</span> today?
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Find quick answers about searching, posting and managing your account, or talk to our
          team directly.
        </p>
        <ul className="-mx-1 -mb-2 mt-4 flex w-[calc(100%+0.5rem)] flex-nowrap justify-center-safe gap-2 overflow-x-auto overscroll-x-contain px-1 py-2 [-ms-overflow-style:none] scrollbar-none sm:gap-3 [&::-webkit-scrollbar]:hidden">
          {HERO_HIGHLIGHTS.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-sky-100 backdrop-blur sm:text-sm"
            >
              <Icon className="h-4 w-4 text-sky-500" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
