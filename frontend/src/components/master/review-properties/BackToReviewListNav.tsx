"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export const REVIEW_PROPERTIES_LIST_PATH = "/backend/properties/review-properties";

export const backToReviewListNavClassName =
  "group inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-transparent bg-linear-to-r-navy-blue px-5 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/30 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-blue";

function BackToReviewListNavContent() {
  return (
    <>
      <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-0.5" aria-hidden />
      Back to review list
    </>
  );
}

type BackToReviewListLinkProps = {
  href?: string;
  className?: string;
};

export function BackToReviewListLink({
  href = REVIEW_PROPERTIES_LIST_PATH,
  className,
}: BackToReviewListLinkProps) {
  return (
    <Link href={href} className={cn(backToReviewListNavClassName, className)}>
      <BackToReviewListNavContent />
    </Link>
  );
}

type BackToReviewListButtonProps = {
  onClick: () => void;
  className?: string;
  disabled?: boolean;
};

export function BackToReviewListButton({ onClick, className, disabled }: BackToReviewListButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        backToReviewListNavClassName,
        "sm:min-w-52 sm:px-6 disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
    >
      <BackToReviewListNavContent />
    </button>
  );
}
