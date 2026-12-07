const PRODUCTION_SITE_URL = "https://lokesha.com";
const PRODUCTION_SITE_NAME = "Lokesha";
const DEFAULT_DEV_SITE_URL = "http://192.168.1.20:3001";

export const IS_PRODUCTION = process.env.NODE_ENV === "production";

// Production always uses the public domain, so canonicals never point at a private host
export const SITE_URL = IS_PRODUCTION
  ? PRODUCTION_SITE_URL
  : (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_DEV_SITE_URL).replace(/\/+$/, "");

// Local builds are named after their host, e.g. 192.168.1.20
export const SITE_NAME = IS_PRODUCTION
  ? PRODUCTION_SITE_NAME
  : new URL(SITE_URL).hostname;

export const buildSiteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
