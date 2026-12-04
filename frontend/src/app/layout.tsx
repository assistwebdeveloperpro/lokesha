import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { RecentSearchesSync } from "@/components/landing/recent-searches/RecentSearchesSync";
import { SeenHistorySync } from "@/components/landing/seen-properties/SeenHistorySync";
import { ToastProvider } from "@/components/shared/ui/ToastProvider";
import { DEFAULT_OG_IMAGE_PATH, SITE_DESCRIPTION } from "@/lib/seo/pageMetadata";
import { SITE_NAME, SITE_URL } from "@/lib/siteUrl";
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
  title: "Lokesha",
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Lokesha",
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE_PATH, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lokesha",
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_PATH],
  },
};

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
        <ToastProvider>
          <SeenHistorySync />
          <RecentSearchesSync />
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
