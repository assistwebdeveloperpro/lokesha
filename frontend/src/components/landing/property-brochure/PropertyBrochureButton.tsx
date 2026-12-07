"use client";

import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { ConnectSellerModal, type ConnectSellerModalCopy } from "@/components/landing/property-contact/ConnectSellerModal";
import { usePropertyBrochure } from "./usePropertyBrochure";

const LOGIN_MODAL_COPY: ConnectSellerModalCopy = {
  title: "Login to Download Brochure",
  description: "Share your details and verify with OTP to download the brochure.",
  submitLabel: "Login",
  verifyLabel: "Verify & Download",
};

type PropertyBrochureButtonProps = {
  propertyId: string;
  className: string;
  children: ReactNode;
};

export function PropertyBrochureButton({ propertyId, className, children }: PropertyBrochureButtonProps) {
  const { start, isLoading, isLoginModalOpen, closeLoginModal, handleVerified } = usePropertyBrochure(propertyId);

  return (
    <>
      <button
        type="button"
        onClick={start}
        disabled={isLoading}
        aria-busy={isLoading}
        className={`${className} disabled:cursor-not-allowed disabled:opacity-70`}
      >
        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : children}
      </button>
      {isLoginModalOpen ? (
        <ConnectSellerModal onClose={closeLoginModal} onVerified={handleVerified} copy={LOGIN_MODAL_COPY} />
      ) : null}
    </>
  );
}
