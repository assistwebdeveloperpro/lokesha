"use client";

import { Loader2, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { authOtpDigitClassName } from "@/components/shared/auth/authForm.styles";
import { useToast } from "@/components/shared/ui/ToastProvider";
import { ApiError } from "@/services/apiClient";
import { verifyOtp } from "@/services/shared/auth.service";
import { setSession } from "@/services/session";

const OTP_LENGTH = 4;

type RequirementOtpModalProps = {
  email: string;
  mobile: string;
  onClose: () => void;
  onResend: () => Promise<void>;
  onVerified: (token: string) => void;
};

export function RequirementOtpModal({ email, mobile, onClose, onResend, onVerified }: RequirementOtpModalProps) {
  const headingId = useId();
  const { showToast } = useToast();
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const code = otp.join("");
    if (code.length !== OTP_LENGTH) {
      showToast("Please enter the verification code.", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      const { token, role } = await verifyOtp({ mobile_number: mobile, otp: code });
      setSession(token, role);
      onVerified(token);
    } catch (error) {
      // A wrong code saves nothing, the user can retry or close the dialog
      showToast(error instanceof ApiError ? error.message : "OTP is not verified. Please try again.", "error");
      setOtp(Array(OTP_LENGTH).fill(""));
      otpRefs.current[0]?.focus();
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    try {
      await onResend();
    } finally {
      setIsResending(false);
    }
  };

  const updateDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setOtp((prev) => prev.map((current, i) => (i === index ? digit : current)));
    if (digit && index < OTP_LENGTH - 1) otpRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) otpRefs.current[index - 1]?.focus();
  };

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;
    setOtp(Array.from({ length: OTP_LENGTH }, (_, i) => pasted[i] ?? ""));
    otpRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div aria-hidden className="absolute inset-0 bg-slate-900/55 backdrop-blur-[2px]" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className="relative w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xl shadow-slate-900/15 sm:p-7"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-500 transition hover:text-slate-700"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>

        <h2 id={headingId} className="font-display text-xl font-bold tracking-tight text-slate-900">
          Verify your email
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Enter the 4-digit code sent to {email}. Your requirement is saved once it is verified.
        </p>

        <form className="mt-5 space-y-3.5" onSubmit={handleSubmit}>
          <div className="flex justify-center gap-2.5 sm:gap-3" onPaste={handlePaste}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  otpRefs.current[index] = element;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                value={digit}
                aria-label={`Digit ${index + 1} of verification code`}
                onChange={(event) => updateDigit(index, event.target.value)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                className={authOtpDigitClassName(false)}
                autoFocus={index === 0}
              />
            ))}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r-navy-blue px-5 text-sm font-semibold text-white shadow-md transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
            {isSubmitting ? "Verifying..." : "Verify & Submit"}
          </button>
          <button
            type="button"
            disabled={isResending}
            onClick={handleResend}
            className="w-full cursor-pointer text-center text-sm font-medium text-slate-600 underline decoration-slate-400 underline-offset-4 transition hover:text-navy-blue hover:decoration-navy-blue disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isResending ? "Sending code..." : "Resend code"}
          </button>
        </form>
      </div>
    </div>,
    document.body,
  );
}
