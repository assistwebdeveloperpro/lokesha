import { Handshake, type LucideIcon, ShieldCheck, Sparkles, Users } from "lucide-react";

type AboutValue = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const SECTION_TITLE = "What we stand for";
const SECTION_SUBTITLE = "The principles behind every listing, every feature and every conversation.";

const VALUES: AboutValue[] = [
  {
    title: "Transparency",
    description: "Clear details and honest communication from the first search to the final deal.",
    icon: ShieldCheck,
  },
  {
    title: "Direct connections",
    description: "Reach owners and partners directly, with no hidden charges along the way.",
    icon: Handshake,
  },
  {
    title: "People first",
    description: "Whether you buy, rent or sell, the experience is designed around your needs.",
    icon: Users,
  },
  {
    title: "Always improving",
    description: "We keep adding fresh listings and smarter tools to make searching effortless.",
    icon: Sparkles,
  },
];

export function AboutValuesSection() {
  return (
    <section aria-label={SECTION_TITLE} className="w-full bg-linear-to-r-navy-blue">
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.35),transparent_60%)]"
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-360 px-3 py-10 sm:px-6 lg:px-8">
          <header className="text-center">
            <h2 className="text-xl font-bold text-white sm:text-3xl">{SECTION_TITLE}</h2>
            <p className="mt-2 text-xs text-sky-100 sm:text-base">{SECTION_SUBTITLE}</p>
          </header>

          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className="rounded-2xl bg-linear-to-br from-white via-white to-sky-100 p-5 shadow-lg shadow-slate-950/20"
              >
                <Icon className="h-7 w-7 fill-sky-500/20 text-sky-500" aria-hidden />
                <h3 className="mt-3 text-base font-semibold text-navy-blue">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
