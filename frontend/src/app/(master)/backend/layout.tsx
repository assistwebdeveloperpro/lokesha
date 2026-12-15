import type { Metadata } from "next";

// The admin panel must never show up in search results
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function MasterRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
