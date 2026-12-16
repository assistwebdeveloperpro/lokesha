export type SitemapPage = {
  label: string;
  href: string;
  description: string;
};

export type SitemapPageGroup = {
  title: string;
  pages: SitemapPage[];
};

// Public pages only; account, admin and checkout screens stay out of search
export const SITEMAP_PAGE_GROUPS: SitemapPageGroup[] = [
  {
    title: "Explore Lokesha",
    pages: [
      { label: "Home", href: "/", description: "Search homes, plots and PGs across India" },
      { label: "New Projects", href: "/new-projects", description: "Newly launched and upcoming projects" },
      { label: "Post Property", href: "/post-property", description: "List your property for free" },
      { label: "Share Requirement", href: "/requirement", description: "Tell us what you are looking for" },
    ],
  },
  {
    title: "Company",
    pages: [
      { label: "About Us", href: "/about-us", description: "Our story, vision and values" },
      { label: "Contact Us", href: "/contact-us", description: "Talk to the Lokesha team" },
      { label: "Give Us Your Review", href: "/review", description: "Share your experience with us" },
      { label: "Blogs", href: "/blogs", description: "Real estate insights and updates" },
    ],
  },
  {
    title: "Help & Legal",
    pages: [
      { label: "Help Centre", href: "/help", description: "Answers to common questions" },
      { label: "Privacy Policy", href: "/privacy-policy", description: "How we handle your data" },
      {
        label: "Terms & Conditions",
        href: "/terms-and-conditions",
        description: "Rules for using Lokesha Realty",
      },
      { label: "Sitemap", href: "/sitemap", description: "Every section of Lokesha in one place" },
    ],
  },
];

export const SITEMAP_PAGES: SitemapPage[] = SITEMAP_PAGE_GROUPS.flatMap(
  (group) => group.pages,
);
