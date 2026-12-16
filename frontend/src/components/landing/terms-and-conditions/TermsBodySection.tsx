import { Info } from "lucide-react";
import Link from "next/link";
import type {
  PolicyBlock,
  PolicySection,
} from "@/components/landing/privacy-policy/privacy-policy-data";
import { TERMS_CONTACT_EMAIL, TERMS_SECTIONS } from "./terms-and-conditions-data";
import { TermsSidebar } from "./TermsSidebar";

function TermsBlockView({ block }: { block: PolicyBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="text-[15px] leading-relaxed text-slate-600">{block.text}</p>;
    case "subheading":
      return <h3 className="pt-2 text-base font-semibold text-navy-blue">{block.text}</h3>;
    case "callout":
      return (
        <div className="flex gap-3 rounded-xl border border-sky-100 bg-sky-50/70 p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" aria-hidden />
          <p className="text-[15px] leading-relaxed text-slate-700">{block.text}</p>
        </div>
      );
    case "list":
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li key={item.label ?? item.text} className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" aria-hidden />
              <div className="min-w-0 text-[15px] leading-relaxed text-slate-600">
                {item.label && (
                  <span className="font-semibold text-navy-blue">{item.label}: </span>
                )}
                {item.text}
                {item.children && (
                  <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                    {item.children.map((child) => (
                      <li key={child} className="flex items-center gap-2 text-sm text-slate-600">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden />
                        {child}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      );
  }
}

function TermsSectionCard({ section, index }: { section: PolicySection; index: number }) {
  const Icon = section.icon;
  const isContact = section.id === "contact";

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="scroll-mt-28 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 sm:p-7"
    >
      <div className="flex items-center gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-100">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <span className="text-xs font-semibold tracking-wider text-sky-500 uppercase">
            Section {String(index + 1).padStart(2, "0")}
          </span>
          <h2 id={`${section.id}-title`} className="text-lg font-bold text-navy-blue sm:text-xl">
            {section.title}
          </h2>
        </div>
      </div>
      <div className="mt-5 space-y-4">
        {section.blocks.map((block, blockIndex) => (
          <TermsBlockView key={blockIndex} block={block} />
        ))}
        {isContact && (
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`mailto:${TERMS_CONTACT_EMAIL}`}
              className="inline-flex items-center rounded-full bg-navy-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-600"
            >
              Email {TERMS_CONTACT_EMAIL}
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-blue ring-1 ring-slate-300 transition-colors hover:bg-sky-50"
            >
              Visit contact page
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function TermsBodySection() {
  return (
    <section className="bg-slate-50/60">
      <div className="mx-auto w-full max-w-360 px-3 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] xl:gap-12">
          <TermsSidebar />

          <div className="min-w-0 space-y-5">
            {TERMS_SECTIONS.map((section, index) => (
              <TermsSectionCard key={section.id} section={section} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
