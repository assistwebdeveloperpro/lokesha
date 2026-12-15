import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { PrivacyPolicyContent } from "@/components/landing/privacy-policy/PrivacyPolicyContent";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Lokesha - Property Listings",
  ogTitle: "Privacy Policy",
  description:
    "Learn what information Lokesha collects, how we use and share it, and the choices you have to access, update or delete your data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <PrivacyPolicyContent />
      </main>
    </div>
  );
}
