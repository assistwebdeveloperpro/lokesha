import type { Metadata } from "next";

// Dashboard and auth screens are private, so they stay out of search results
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function UserRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
