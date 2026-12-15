import Link from "next/link";
import { ArrowRight, Mail, MessageSquare, Phone } from "lucide-react";
import { HEADER_CONTACT } from "@/components/shared/layout/header-data";

const SUPPORT_CHANNELS = [
  {
    title: "Call us",
    detail: HEADER_CONTACT.phoneDisplay,
    href: `tel:${HEADER_CONTACT.phoneHref}`,
    icon: Phone,
  },
  {
    title: "Email us",
    detail: HEADER_CONTACT.email,
    href: `mailto:${HEADER_CONTACT.email}`,
    icon: Mail,
  },
  {
    title: "Send an enquiry",
    detail: "We reply within one working day",
    href: "/contact-us",
    icon: MessageSquare,
  },
];

export function HelpSupportSection() {
  return (
    <section aria-labelledby="help-support-title" className="w-full">
      <div className="mx-auto w-full max-w-360 px-3 pb-10 sm:px-6 lg:px-8 lg:pb-16">
        <div className="relative overflow-hidden rounded-3xl border border-sky-100 bg-linear-to-r from-sky-50 via-white to-sky-100 px-5 py-8 shadow-xl shadow-sky-900/10 sm:px-10 sm:py-12">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.35),transparent_60%)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 id="help-support-title" className="text-xl font-bold text-navy-blue sm:text-2xl">
              Still need help?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-base">
              Our support team is happy to help with any listing, search or account question.
            </p>
          </div>

          <ul className="relative mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            {SUPPORT_CHANNELS.map(({ title, detail, href, icon: Icon }) => (
              <li key={title}>
                <Link
                  href={href}
                  className="group flex h-full items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-sky-100 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-sky-300"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-navy-blue">{title}</span>
                    <span className="block truncate text-xs text-slate-500">{detail}</span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-sky-500 transition group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
