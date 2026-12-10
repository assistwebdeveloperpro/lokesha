import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { RecentSearchesSync } from "@/components/landing/recent-searches/RecentSearchesSync";
import { SeenHistorySync } from "@/components/landing/seen-properties/SeenHistorySync";
import { ToastProvider } from "@/components/shared/ui/ToastProvider";
import { HOME_TITLE } from "@/lib/seo/landingMetadata";
import { DEFAULT_OG_IMAGE_PATH, SITE_DESCRIPTION } from "@/lib/seo/pageMetadata";
import { IS_PRODUCTION, SITE_NAME, SITE_URL } from "@/lib/siteUrl";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "./fonts/inter-400.woff2", weight: "400" },
    { path: "./fonts/inter-500.woff2", weight: "500" },
    { path: "./fonts/inter-600.woff2", weight: "600" },
    { path: "./fonts/inter-700.woff2", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-400.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

const plusJakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-600.woff2", weight: "600" },
    { path: "./fonts/plus-jakarta-sans-700.woff2", weight: "700" },
    { path: "./fonts/plus-jakarta-sans-800.woff2", weight: "800" },
  ],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // Local hosts must never be indexed
  robots: IS_PRODUCTION
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE_PATH, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_PATH],
  },
};

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} ${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        {GTM_ID && (
          <>
            <Script id="gtm-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`}
            </Script>
            <Script
              id="gtm-loader"
              src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
              strategy="afterInteractive"
            />
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          </>
        )}
        {CLARITY_ID && (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
          </Script>
        )}
        <ToastProvider>
          <SeenHistorySync />
          <RecentSearchesSync />
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
