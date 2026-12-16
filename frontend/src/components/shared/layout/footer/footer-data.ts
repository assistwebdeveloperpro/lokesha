import { HEADER_CONTACT } from "@/components/shared/layout/header-data";

export const FOOTER_BRAND = {
  name: "Lokesha",
  tagline: "Your trusted partner in property.",
  description:
    "Lokesha is a trusted real estate platform connecting buyers, sellers, owners, agents, and builders through seamless property solutions, making property discovery and transactions simpler, faster, and more efficient.",
} as const;

export const FOOTER_CONTACT = {
  email: HEADER_CONTACT.email,
  phoneDisplay: HEADER_CONTACT.phoneDisplay,
  phoneHref: HEADER_CONTACT.phoneHref,
} as const;

export type FooterLink = {
  label: string;
  href: string;
};

export const COMPANY_LINKS: FooterLink[] = [
  { label: "About us", href: "/about-us" },
  { label: "Contact us", href: "/contact-us" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export const EXPLORE_LINKS: FooterLink[] = [
  { label: "Sitemap", href: "/sitemap" },
  { label: "Blogs", href: "/blogs" },
  { label: "Share requirement", href: "/requirement" },
  { label: "Give us your review", href: "/review" },
];

export type SocialLink = {
  label: "Facebook" | "Instagram" | "Twitter" | "YouTube";
  href: string;
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "https://www.instagram.com/lokesharealty/" },
  { label: "Twitter", href: "#" },
  { label: "YouTube", href: "#" },
];

export const FOOTER_COPYRIGHT = "Copyright © 2026 Lokesha. Designed and Developed by Magesture Technology LLP.";
