import { ArrowLeft, Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import {
  POST_PROPERTY_BACK_BTN,
  POST_PROPERTY_PRIMARY_BTN,
  POST_PROPERTY_SECONDARY_BTN,
  POST_PROPERTY_STEP_ACCENT,
  POST_PROPERTY_STEP_ACTIONS,
  POST_PROPERTY_STEP_DESC,
  POST_PROPERTY_STEP_HEADER,
  POST_PROPERTY_STEP_TITLE,
} from "../config/postPropertyForm.styles";

type PostPropertyStepCardProps = {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  onBack?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  isActionDisabled?: boolean;
  isActionLoading?: boolean;
  actionClassName?: string;
  actionSlot?: ReactNode;
  children: ReactNode;
};

export default function PostPropertyStepCard({
  title,
  description,
  actionLabel,
  onAction,
  onBack,
  secondaryActionLabel,
  onSecondaryAction,
  isActionDisabled = false,
  isActionLoading = false,
  actionClassName,
  actionSlot,
  children,
}: PostPropertyStepCardProps) {
  return (
    <section
      className={`post-property-form-card mt-6 px-1.5 py-4 sm:mt-10 sm:p-6 ${
        onBack ? "" : "lg:p-8"
      }`}
    >
      {onBack ? (
        <div className="mb-4 flex justify-start">
          <button
            type="button"
            onClick={onBack}
            className={`post-property-review-nav ${POST_PROPERTY_BACK_BTN}`}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
          </button>
        </div>
      ) : null}

      <div className={POST_PROPERTY_STEP_HEADER}>
        <span className={POST_PROPERTY_STEP_ACCENT} aria-hidden />
        <div className="min-w-0">
          <h2 className={POST_PROPERTY_STEP_TITLE}>{title}</h2>
          <p className={POST_PROPERTY_STEP_DESC}>{description}</p>
        </div>
      </div>

      <div className="space-y-6">
        {children}

        <div className={POST_PROPERTY_STEP_ACTIONS}>
          {secondaryActionLabel && onSecondaryAction ? (
            <button
              type="button"
              onClick={onSecondaryAction}
              disabled={isActionDisabled}
              className={`${POST_PROPERTY_SECONDARY_BTN} disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {secondaryActionLabel}
            </button>
          ) : null}
          {actionSlot ?? (
            <button
              type="button"
              onClick={onAction}
              disabled={isActionDisabled}
              className={
                actionClassName ??
                `post-property-review-nav ${POST_PROPERTY_PRIMARY_BTN} disabled:cursor-not-allowed disabled:opacity-60`
              }
            >
              {isActionLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
              ) : null}
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
