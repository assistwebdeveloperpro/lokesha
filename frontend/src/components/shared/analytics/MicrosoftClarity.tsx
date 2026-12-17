"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
const ADMIN_PATH_PREFIX = "/backend";

function isAdminPath(pathname: string | null): boolean {
  return (
    pathname === ADMIN_PATH_PREFIX ||
    Boolean(pathname?.startsWith(`${ADMIN_PATH_PREFIX}/`))
  );
}

export function MicrosoftClarity() {
  const pathname = usePathname();

  if (!CLARITY_ID || isAdminPath(pathname)) return null;

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
    </Script>
  );
}
