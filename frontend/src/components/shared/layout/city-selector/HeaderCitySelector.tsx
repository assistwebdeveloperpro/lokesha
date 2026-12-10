"use client";

import { ChevronDown, ChevronUp, MapPin } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "@/components/shared/ui/ToastProvider";
import CitySelectorDropdown from "./CitySelectorDropdown";
import { ALL_INDIA_LABEL, storeCity, storeLocation } from "./citySelector.shared";
import { DETECT_ERROR_MESSAGES, detectCity, getDetectErrorCode } from "./detectCity";
import { useHeaderCity } from "./useHeaderCity";

type HeaderCitySelectorProps = {
  variant?: "desktop" | "mobile";
  appearance?: "plain" | "chip";
};

export default function HeaderCitySelector({
  variant = "desktop",
  appearance = "plain",
}: HeaderCitySelectorProps) {
  const selectedCity = useHeaderCity();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Storing the city notifies useHeaderCity, which updates selectedCity
  const persistCity = storeCity;

  const close = useCallback(() => setOpen(false), []);

  const handleDetectLocation = useCallback(async () => {
    try {
      const location = await detectCity();
      storeLocation(location);
      showToast(`Showing properties in ${location.city}`);
    } catch (error) {
      showToast(DETECT_ERROR_MESSAGES[getDetectErrorCode(error)], "error");
    }
  }, [showToast]);

  const isInsideSelector = useCallback((target: EventTarget | null) => {
    if (!(target instanceof Node)) return false;
    return Boolean(rootRef.current?.contains(target) || panelRef.current?.contains(target));
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setOpen(false), 120);
  }, [clearCloseTimer]);

  const handleOpen = useCallback(() => {
    clearCloseTimer();
    setOpen(true);
  }, [clearCloseTimer]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!isInsideSelector(event.target)) close();
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, close, isInsideSelector]);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  const triggerLabel = selectedCity || ALL_INDIA_LABEL;
  const isDesktop = variant === "desktop";
  const isChip = appearance === "chip";  const ChevronIcon = open ? ChevronUp : ChevronDown;

  return (
    <div
      ref={rootRef}
      className="relative min-w-0"
      onMouseEnter={isDesktop ? handleOpen : undefined}
      onMouseLeave={
        isDesktop
          ? (event) => {
              if (isInsideSelector(event.relatedTarget)) return;
              scheduleClose();
            }
          : undefined
      }
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={
          isChip
            ? "inline-flex h-9 max-w-full min-w-0 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 text-sm font-semibold text-navy-blue shadow-sm ring-1 ring-sky-200 transition hover:ring-sky-400"
            : "inline-flex max-w-full min-w-0 cursor-pointer items-center gap-0.5 rounded-md px-1 py-1 text-sm font-light text-white sm:gap-1 sm:text-base"
        }
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        {isChip && <MapPin className="h-4 w-4 shrink-0 text-sky-600" aria-hidden />}
        <span className="truncate">{triggerLabel}</span>
        <ChevronIcon className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
      </button>

      {open && (
        <CitySelectorDropdown
          variant={variant}
          selectedCity={selectedCity}
          onSelectCity={persistCity}
          onDetectLocation={handleDetectLocation}
          onClose={close}
          triggerRef={triggerRef}
          panelRef={panelRef}
          onMouseEnter={isDesktop ? handleOpen : undefined}
          onMouseLeave={
            isDesktop
              ? (event) => {
                  if (isInsideSelector(event.relatedTarget)) return;
                  scheduleClose();
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
