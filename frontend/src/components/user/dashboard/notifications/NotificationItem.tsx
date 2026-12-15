"use client";

import { Check, XCircle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { getAssetUrl } from "@/services/apiClient";
import type { UserNotification } from "@/services/shared/userNotifications.service";
import { formatTimeAgo } from "./formatTimeAgo";

type NotificationItemProps = {
  notification: UserNotification;
  isBusy: boolean;
  onMarkAsRead: (id: string) => void;
  href?: string | null;
  onActivate?: (notification: UserNotification) => void;
};

const REJECTED_TYPE = "property_rejected";
const REJECTION_PREFIX = /^Your property was (?:rejected:|not approved\. Reason:)\s*/i;

const FALLBACK_IMAGE = "/no-photo-available.png";
const IMAGE_DIR = "/assets/images/notifications";

// Notifications without a property have no photo, so the type picks the picture
const TYPE_IMAGES: Record<string, string> = {
  free_package_granted: `${IMAGE_DIR}/welcome.svg`,
  listings_granted: `${IMAGE_DIR}/credits.svg`,
  payment_success: `${IMAGE_DIR}/payment.svg`,
  subscription_purchased: `${IMAGE_DIR}/payment.svg`,
  payment_failed: `${IMAGE_DIR}/alert.svg`,
  refund_issued: `${IMAGE_DIR}/refund.svg`,
  subscription_extended: `${IMAGE_DIR}/subscription.svg`,
  subscription_ending_soon: `${IMAGE_DIR}/alert.svg`,
  subscription_ended: `${IMAGE_DIR}/alert.svg`,
  contact_enquiry_received: `${IMAGE_DIR}/enquiry.svg`,
  requirement_received: `${IMAGE_DIR}/enquiry.svg`,
};

export default function NotificationItem({
  notification,
  isBusy,
  onMarkAsRead,
  href = null,
  onActivate,
}: NotificationItemProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const hasPropertyImage = Boolean(notification.image) && !hasImageError;
  const imageSrc = hasPropertyImage
    ? getAssetUrl(notification.image as string)
    : (notification.propertyId ? undefined : TYPE_IMAGES[notification.type]) ?? FALLBACK_IMAGE;
  const isRejected = notification.type === REJECTED_TYPE;
  const rejectionReason = notification.message.replace(REJECTION_PREFIX, "");
  const isActivatable = Boolean(href && onActivate);

  const handleActivate = () => {
    if (!isActivatable || isBusy) return;
    onActivate?.(notification);
  };

  return (
    <li className={`border-b border-slate-100 ${isBusy ? "opacity-60" : ""}`}>
      <div
        role={isActivatable ? "button" : undefined}
        tabIndex={isActivatable ? 0 : undefined}
        onClick={isActivatable ? handleActivate : undefined}
        onKeyDown={
          isActivatable
            ? (event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleActivate();
                }
              }
            : undefined
        }
        className={`flex gap-3 px-4 py-4 ${isActivatable ? "cursor-pointer transition hover:bg-slate-50" : ""}`}
      >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
        <Image
          src={imageSrc}
          alt={notification.title}
          fill
          sizes="64px"
          onError={() => setHasImageError(true)}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-slate-900" title={notification.title}>
          {notification.title}
        </p>
        {isRejected ? (
          <>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-700">
              <XCircle className="h-3.5 w-3.5" aria-hidden />
              Rejected
            </span>
            <div className="mt-2 rounded-lg border-l-4 border-red-400 bg-red-50/60 px-3 py-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-red-700">Reason</p>
              <p className="mt-0.5 wrap-break-word text-sm text-slate-700">{rejectionReason}</p>
            </div>
          </>
        ) : (
          <p className="mt-0.5 wrap-break-word text-sm text-slate-600">{notification.message}</p>
        )}

        <div className="mt-2 flex items-center justify-between gap-3">
          {notification.isRead ? (
            <span className="text-xs font-medium text-slate-400">Read</span>
          ) : (
            <button
              type="button"
              disabled={isBusy}
              onClick={(event) => {
                event.stopPropagation();
                onMarkAsRead(notification.id);
              }}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-sky-700 transition hover:text-sky-900 disabled:cursor-not-allowed"
            >
              <Check className="h-3.5 w-3.5" aria-hidden />
              Mark as read
            </button>
          )}
          <span className="shrink-0 text-xs text-slate-400">{formatTimeAgo(notification.createdAt)}</span>
        </div>
      </div>
      </div>
    </li>
  );
}
