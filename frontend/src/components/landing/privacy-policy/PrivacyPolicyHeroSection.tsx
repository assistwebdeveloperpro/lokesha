import {
  Building2,
  CalendarDays,
  Globe,
  Lock,
  Mail,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  PRIVACY_CONTACT_EMAIL,
  PRIVACY_INTRO,
  PRIVACY_LAST_UPDATED,
} from "./privacy-policy-data";

const TRUST_POINTS = [
  { label: "We never sell your data", icon: ShieldCheck },
  { label: "Encrypted in transit", icon: Lock },
];

const AT_A_GLANCE: { label: string; value: string; icon: LucideIcon }[] = [
  { label: "Operated by", value: "Magesture Technologies LLP", icon: Building2 },
  { label: "Applies to", value: "Lokesha.com website", icon: Globe },
  { label: "Last updated", value: PRIVACY_LAST_UPDATED, icon: CalendarDays },
  { label: "Privacy queries", value: PRIVACY_CONTACT_EMAIL, icon: Mail },
];

export function PrivacyPolicyHeroSection() {
  return (
    <section
      aria-labelledby="privacy-hero-title"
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
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(14,165,233,0.14)_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-360 items-center gap-10 px-3 py-14 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14 lg:px-8 lg:py-20">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 py-1 pr-3.5 pl-1 text-xs font-semibold tracking-wide text-sky-700 uppercase shadow-sm ring-1 ring-sky-100 backdrop-blur">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-sky-400 to-sky-600 text-white">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            </span>
            Legal &amp; Privacy
          </span>

          <h1
            id="privacy-hero-title"
            className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-navy-blue sm:text-5xl lg:text-6xl"
          >
            Your privacy is{" "}
            <span className="relative inline-block bg-linear-to-r from-sky-500 to-sky-700 bg-clip-text text-transparent">
              our priority
              <svg
                viewBox="0 0 200 12"
                className="absolute -bottom-2 left-0 h-2.5 w-full text-sky-300"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden
              >
                <path
                  d="M2 8.5C40 3 100 2 198 7"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0">
            {PRIVACY_INTRO}
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start">
            {TRUST_POINTS.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-sky-100 backdrop-blur sm:text-sm"
              >
                <Icon className="h-4 w-4 text-sky-500" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <dl className="mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-white/90 shadow-xl shadow-sky-900/5 ring-1 ring-sky-100 backdrop-blur lg:max-w-none">
          <div className="bg-navy-blue px-6 py-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-sky-300 uppercase">
              Policy at a glance
            </p>
          </div>
          <div className="divide-y divide-slate-100">
            {AT_A_GLANCE.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center gap-4 px-6 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-100">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                    {label}
                  </dt>
                  <dd className="truncate text-sm font-semibold text-navy-blue sm:text-[15px]">
                    {value}
                  </dd>
                </div>
              </div>
            ))}
          </div>
        </dl>
      </div>
    </section>
  );
}
