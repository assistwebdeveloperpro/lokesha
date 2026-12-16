"use client";

import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import { buildLandingUrl } from "@/lib/property-search-url/buildLandingUrl";
import {
  COMPANY_LINKS,
  EXPLORE_LINKS,
  FOOTER_BRAND,
  FOOTER_CONTACT,
  FOOTER_COPYRIGHT,
  SOCIAL_LINKS,
  type FooterLink,
} from "./footer-data";
import { FooterSocialIcon } from "./FooterSocialIcons";

const linkClass =
  "group inline-flex items-center gap-2 text-[15px] text-slate-300 transition-colors hover:text-white";

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">{title}</h3>
      <span className="mt-2.5 block h-0.5 w-8 rounded-full bg-sky-400/70" aria-hidden />
      <div className="mt-5">{children}</div>
    </div>
  );
}

function FooterLinkList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="space-y-1">
      {links.map((link) => (
        <li key={link.label}>
          <Link href={link.href} className={linkClass}>
            <span
              className="h-px w-0 bg-sky-300 transition-all duration-200 group-hover:w-3"
              aria-hidden
            />
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ContactRow({
  icon,
  label,
  href,
  value,
}: {
  icon: ReactNode;
  label: string;
  href: string;
  value: string;
}) {
  return (
    <li>
      <Link href={href} className="group flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-sky-300 ring-1 ring-white/10 transition-colors group-hover:bg-sky-400/15 group-hover:ring-sky-300/40">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {label}
          </span>
          <span className="block truncate text-sm font-medium text-white transition-colors group-hover:text-sky-300">
            {value}
          </span>
        </span>
      </Link>
    </li>
  );
}

export default function Footer() {
  const city = useHeaderCity();
  const cityName = city === ALL_INDIA_LABEL ? null : city;

  const serviceLinks: FooterLink[] = [
    {
      label: "Buy Properties",
      href: buildLandingUrl({ category: "residential", cityName, transaction: "buy" }),
    },
    { label: "Sell Properties", href: "/post-property" },
    {
      label: "Rent properties",
      href: buildLandingUrl({ category: "residential", cityName, transaction: "rent" }),
    },
  ];

  return (
    <footer className="relative mt-auto shrink-0 overflow-hidden bg-navy-blue font-sans text-slate-300">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-sky-400/70 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-360 px-4 pb-10 pt-16 sm:px-6 lg:pt-20">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 xl:gap-x-12">
          <div className="flex flex-col items-start gap-3 sm:col-span-2 lg:col-span-12 xl:col-span-3">
            <Link href="/" className="inline-block transition-opacity hover:opacity-90">
              <span className="font-display text-4xl font-bold tracking-tight text-white">
                {FOOTER_BRAND.name}
              </span>
            </Link>
            <p className="text-sm font-medium tracking-wide text-sky-300">
              {FOOTER_BRAND.tagline}
            </p>
            <p className="max-w-md text-[15px] leading-relaxed text-slate-400">
              {FOOTER_BRAND.description}
            </p>
          </div>

          <div className="lg:col-span-3 xl:col-span-2">
            <FooterColumn title="Company">
              <FooterLinkList links={COMPANY_LINKS} />
            </FooterColumn>
          </div>

          <div className="lg:col-span-3 xl:col-span-2">
            <FooterColumn title="Services">
              <FooterLinkList links={serviceLinks} />
            </FooterColumn>
          </div>

          <div className="lg:col-span-3 xl:col-span-2">
            <FooterColumn title="Explore">
              <FooterLinkList links={EXPLORE_LINKS} />
            </FooterColumn>
          </div>

          <div className="min-w-0 sm:col-span-2 lg:col-span-3 xl:col-span-3">
            <FooterColumn title="Contact">
              <ul className="space-y-4">
                <ContactRow
                  icon={<Phone className="h-4 w-4" strokeWidth={2} aria-hidden />}
                  label="Call us"
                  href={`tel:${FOOTER_CONTACT.phoneHref}`}
                  value={FOOTER_CONTACT.phoneDisplay}
                />
                <ContactRow
                  icon={<Mail className="h-4 w-4" strokeWidth={2} aria-hidden />}
                  label="Email"
                  href={`mailto:${FOOTER_CONTACT.email}`}
                  value={FOOTER_CONTACT.email}
                />
              </ul>
              <ul className="mt-6 flex flex-wrap items-center gap-2.5" aria-label="Social media">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <Link
                      href={social.href}
                      {...(social.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-300 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-sky-400 hover:text-navy-blue hover:ring-sky-300"
                    >
                      <FooterSocialIcon label={social.label} className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-7">
          <p className="text-left text-sm text-slate-400">{FOOTER_COPYRIGHT}</p>
        </div>
      </div>
    </footer>
  );
}
