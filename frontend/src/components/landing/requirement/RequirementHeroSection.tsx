import { Clock, ShieldCheck, Users } from "lucide-react";

const HIGHLIGHTS = [
  { label: "Matched with verified sellers", icon: Users },
  { label: "Response within 24 hours", icon: Clock },
  { label: "Your details stay private", icon: ShieldCheck },
];

export function RequirementHeroSection() {
  return (
    <section
      aria-labelledby="requirement-hero-title"
      className="relative w-full overflow-hidden border-b border-sky-200 bg-linear-to-br from-sky-100 via-sky-50 to-sky-100"
    >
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
      <div
        className="pointer-events-none absolute top-1/3 right-[12%] hidden h-4 w-4 rounded-full bg-sky-400/70 lg:block"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-1/4 left-[10%] hidden h-6 w-6 rotate-45 rounded-md border-2 border-sky-400/60 lg:block"
        aria-hidden
      />

      <div className="relative w-full px-3 py-12 text-center sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase shadow-sm ring-1 ring-sky-200">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-500" aria-hidden />
          Tell us what you need
        </span>
        <h1
          id="requirement-hero-title"
          className="mt-4 text-3xl leading-tight font-bold text-navy-blue sm:text-4xl lg:text-5xl"
        >
          Share Your <span className="text-sky-500">Requirement</span>
        </h1>
        <span
          className="mx-auto mt-4 block h-1 w-16 rounded-full bg-linear-to-r from-sky-500 to-sky-300"
          aria-hidden
        />
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Tell us the city, budget and property type you are looking for and we will connect you with matching sellers.
        </p>

        <ul className="mt-6 flex w-full max-w-full min-w-0 touch-pan-x flex-nowrap items-center justify-start gap-3 overflow-x-auto overscroll-x-contain px-1 py-2 [-ms-overflow-style:none] scrollbar-none sm:justify-center sm:gap-4 [&::-webkit-scrollbar]:hidden">
          {HIGHLIGHTS.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-white py-1.5 pr-4 pl-1.5 text-xs font-medium text-slate-700 shadow-md shadow-sky-900/5 ring-1 ring-sky-100 sm:text-sm"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-linear-to-br from-sky-500 to-sky-400 text-white">
                <Icon className="h-3.5 w-3.5" aria-hidden />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
