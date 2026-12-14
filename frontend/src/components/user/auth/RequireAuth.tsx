"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSessionToken } from "@/hooks/useSessionStore";
import { setPostLoginRedirect } from "@/lib/postLoginRedirect";
import { getToken } from "@/services/session";

export default function RequireAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const token = useSessionToken();

  useEffect(() => {
    // The store reports no token until hydration ends, so storage is checked directly
    if (getToken()) return;

    setPostLoginRedirect(pathname);
    router.replace("/login");
  }, [pathname, router, token]);

  if (!token) {
    return null;
  }

  return <>{children}</>;
}
