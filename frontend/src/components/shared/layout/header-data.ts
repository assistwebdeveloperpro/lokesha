export const HEADER_CONTACT = {
  email: "sales@lokesha.com",
  phoneDisplay: "+91 6359329813",
  phoneHref: "+916359329813",
  address: "807, Magesture Technology LLP, nr. Bopal Aproach, Bopal, Ahmedabad, Gujarat 380058",
} as const;

export const MAIN_NAV_ITEMS = [
  { label: "Buy", href: "#" },
  { label: "Rent", href: "#" },
  { label: "Sell", href: "#" },
  { label: "About us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Lokesha Advice", href: "/advice", badge: "NEW" as const },
  { label: "Help", href: "/help" },
];

export type HeaderMenuLink = {
  label: string;
  href: string;
  badge?: "NEW";
};

export type SellMenuLink = {
  label: string;
  href: string;
  badge?: "FREE";
  requireLogin?: boolean;
};

export const SELL_MENU_LINKS: SellMenuLink[] = [
  { label: "Post Property", href: "/post-property", badge: "FREE" },
  { label: "My Dashboard", href: "/user/dashboard", requireLogin: true },
];

export const GUEST_ACTIVITY_LINKS: HeaderMenuLink[] = [
  { label: "Requested Properties", href: "#", badge: "NEW" },
  { label: "Lokesha Diary", href: "#", badge: "NEW" },
  { label: "Contacted Properties", href: "#" },
  { label: "Viewed Properties", href: "#" },
  { label: "Shortlisted Properties", href: "#" },
  { label: "Searches", href: "#" },
];

export const GUEST_SECONDARY_LINKS: HeaderMenuLink[] = [
  { label: "Recommendations", href: "#" },
  { label: "My Profile", href: "/user/profile/account-details" },
];

export const LOGGED_IN_PROFILE_LINK: HeaderMenuLink = {
  label: "My Profile",
  href: "/user/profile/account-details",
};

export const SAVED_PROPERTIES_HREF = "/user/activities/shortlisted-properties";

export const LOGGED_IN_PREMIUM_LINK: HeaderMenuLink = {
  label: "Lokesha Prime",
  href: "#",
  badge: "NEW",
};

export const LOGGED_IN_ACTIVITY_LINKS: HeaderMenuLink[] = [
  { label: "My Dashboard", href: "/user/dashboard" },
  { label: "Manage Properties", href: "/user/properties/manage-properties" },
  { label: "Manage Subscriptions", href: "/user/subscription/subscribed-services" },
  { label: "My activities", href: "/user/activities/contacted-properties" },
];
