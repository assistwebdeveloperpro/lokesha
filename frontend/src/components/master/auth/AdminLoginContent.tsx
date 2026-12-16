"use client";

import Link from "next/link";
import LoadingLabel from "@/components/shared/ui/LoadingLabel";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import FloatingInput from "@/components/shared/FloatingInput";
import AuthFormHeading from "@/components/shared/auth/AuthFormHeading";
import MathCaptcha, { type MathCaptchaHandle } from "@/components/shared/auth/MathCaptcha";
import AdminVerifyForm from "./AdminVerifyForm";
import { adminLogin } from "@/services/master/adminAuth.service";
import { ApiError } from "@/services/apiClient";
import { getAdminToken } from "@/services/adminSession";
import { MASTER_DEFAULT_ROUTE } from "@/components/master/layout/master-dashboard-nav";
import { useToast } from "@/components/shared/ui/ToastProvider";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AdminLoginContent() {
  const router = useRouter();
  const { showToast } = useToast();
  const mathCaptchaRef = useRef<MathCaptchaHandle>(null);
  const [step, setStep] = useState<"login" | "verify">("login");
  const [email, setEmail] = useState("");
  const [mathAnswer, setMathAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpExpiresIn, setOtpExpiresIn] = useState(300);
  const [errors, setErrors] = useState<{
    email?: string;
    mathAnswer?: string;
  }>({});

  useEffect(() => {
    if (getAdminToken()) {
      router.replace(MASTER_DEFAULT_ROUTE);
    }
  }, [router]);

  const normalizedEmail = email.trim().toLowerCase();

  const requestOtp = async (emailAddress: string) => {
    const response = await adminLogin({ email: emailAddress });
    setOtpExpiresIn(response.otp_expires_in);
    showToast(response.message);
    return response.otp_expires_in;
  };

  const handleLoginNext = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: typeof errors = {};
    if (!normalizedEmail) {
      nextErrors.email = "Please enter your email id.";
    } else if (!EMAIL_PATTERN.test(normalizedEmail)) {
      nextErrors.email = "Please enter a valid email id.";
    }
    if (!mathAnswer.trim()) {
      nextErrors.mathAnswer = "Please enter the answer.";
    } else if (!mathCaptchaRef.current?.validate(mathAnswer)) {
      nextErrors.mathAnswer = "Incorrect answer. Please try again.";
      mathCaptchaRef.current?.refresh();
      setMathAnswer("");
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await requestOtp(normalizedEmail);
      setStep("verify");
    } catch (error) {
      showToast(
        error instanceof ApiError ? error.message : "Unable to send the verification code. Please try again.",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="w-full overflow-hidden rounded-xl bg-white shadow-[0_4px_14px_rgba(15,23,42,0.06),0_18px_44px_rgba(15,23,42,0.14)] sm:rounded-2xl">
        <div className="p-3.5 max-[380px]:p-3 sm:p-5 lg:p-6">
          {step === "login" ? (
            <>
              <AuthFormHeading
                title="login"
                description="Enter your registered admin email to continue securely."
              />

              <form className="mt-5 space-y-4 sm:mt-6 sm:space-y-5" onSubmit={handleLoginNext}>
                <FloatingInput
                  id="admin-email"
                  label="Email Address"
                  type="email"
                  variant="underline"
                  value={email}
                  onChange={(value) => {
                    setEmail(value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  error={errors.email}
                />

                <MathCaptcha
                  ref={mathCaptchaRef}
                  id="admin-login-math-answer"
                  value={mathAnswer}
                  onChange={setMathAnswer}
                  error={errors.mathAnswer}
                  onClearError={() => {
                    if (errors.mathAnswer) {
                      setErrors((prev) => ({ ...prev, mathAnswer: undefined }));
                    }
                  }}
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-navy-blue w-full cursor-pointer rounded-xl py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-slate-900/25 transition hover:opacity-95 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <LoadingLabel
                    isLoading={isSubmitting}
                    loadingText="Logging in..."
                    loadingClassName="normal-case"
                  >
                    Next
                  </LoadingLabel>
                </button>

                <div className="text-right">
                  <Link
                    href="#"
                    className="text-sm text-slate-500 transition-colors hover:text-sky-700"
                  >
                    Need help?
                  </Link>
                </div>
              </form>
            </>
          ) : (
            <AdminVerifyForm
              email={normalizedEmail}
              resendSeconds={otpExpiresIn}
              onBack={() => setStep("login")}
              onResend={() => requestOtp(normalizedEmail)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
