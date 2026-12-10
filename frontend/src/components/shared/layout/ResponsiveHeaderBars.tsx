"use client";

import { Heart, Home, Menu, Plus, User } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useSavedPropertiesCount } from "@/components/landing/saved-properties/savedPropertiesStore";
import HeaderCitySelector from "@/components/shared/layout/city-selector/HeaderCitySelector";
import { SAVED_PROPERTIES_HREF } from "./header-data";

type BarProps = {
  scrolled: boolean;
  showCitySelector: boolean;
  sidebarOpen: boolean;
  onOpenMenu: () => void;
};

type MobileHeaderBarProps = BarProps & {
  isLoggedIn: boolean;
  displayInitial: string;
};

type TabletHeaderBarProps = BarProps & {
  accountSlot: ReactNode;
};

function BrandLogo({ showName = true }: { showName?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Lokesha home">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-sky-300 to-sky-500 shadow-md shadow-sky-500/30 ring-1 ring-white/40">
        <Home className="h-4.5 w-4.5 text-navy-blue" strokeWidth={2.5} aria-hidden />
      </span>
      {showName && (
        <span className="font-display text-xl font-bold tracking-tight text-white">
          Lokesha
        </span>
      )}
    </Link>
  );
}

function MenuButton({
  onOpen,
  expanded,
  tone,
}: {
  onOpen: () => void;
  expanded: boolean;
  tone: "dark" | "light";
}) {
  const toneClass =
    tone === "dark"
      ? "bg-white/10 text-white ring-white/20 hover:bg-white/20"
      : "bg-white text-navy-blue ring-sky-200 hover:ring-sky-400";

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg shadow-sm ring-1 transition active:scale-95 ${toneClass}`}
      aria-label="Open menu"
      aria-expanded={expanded}
      aria-controls="mobile-sidebar"
    >
      <Menu className="h-4 w-4" aria-hidden />
    </button>
  );
}

function WishlistButton({ tone }: { tone: "dark" | "light" }) {
  const count = useSavedPropertiesCount();
  const badgeLabel = count > 99 ? "99+" : String(count);
  const toneClass =
    tone === "dark"
      ? "bg-white/10 text-white ring-white/20 hover:bg-white/20"
      : "bg-linear-to-br from-[#12192b] to-[#1e2a42] text-white ring-[#12192b]/30 shadow-md shadow-slate-900/20 hover:brightness-125";

  return (
    <Link
      href={SAVED_PROPERTIES_HREF}
      className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm ring-1 transition active:scale-95 ${toneClass}`}
      aria-label={`Shortlisted properties (${count})`}
    >
      <Heart className="h-5 w-5 text-white" strokeWidth={2} aria-hidden />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">
          {badgeLabel}
        </span>
      )}
    </Link>
  );
}

function PostPropertyCta() {
  return (
    <Link
      href="/post-property"
      className="relative inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-linear-to-r from-sky-500 to-blue-600 pl-1.5 pr-3.5 text-xs font-bold text-white shadow-lg shadow-sky-500/30 ring-1 ring-white/40 transition hover:brightness-110 active:scale-95 md:pr-4 md:text-sm"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25">
        <Plus className="h-4 w-4" strokeWidth={3} aria-hidden />
      </span>
      <span className="whitespace-nowrap">
        Post<span className="hidden min-[360px]:inline md:inline"> Property</span>
      </span>
      <span className="absolute -right-1 -top-2 rounded bg-amber-400 px-1 py-0.5 text-[9px] font-bold uppercase leading-none tracking-wide text-slate-900">
        Free
      </span>
    </Link>
  );
}

export function LoginLink({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const toneClass =
    tone === "dark"
      ? "bg-white text-navy-blue hover:bg-sky-50"
      : "bg-navy-blue text-white";

  return (
    <Link
      href="/login"
      className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-semibold shadow-sm transition active:scale-95 ${toneClass}`}
    >
      <User className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
      Login
    </Link>
  );
}

export function MobileHeaderBar({
  scrolled,
  showCitySelector,
  sidebarOpen,
  onOpenMenu,
  isLoggedIn,
  displayInitial,
}: MobileHeaderBarProps) {
  return (
    <div className="md:hidden">
      <div
        className={`bg-linear-to-b-navy-blue transition-shadow duration-300 ${
          scrolled ? "shadow-lg shadow-slate-950/25" : ""
        }`}
      >
        <div
          className="grid h-14 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3"
        >
          <div className="flex justify-start">
            <MenuButton onOpen={onOpenMenu} expanded={sidebarOpen} tone="dark" />
          </div>
          <BrandLogo />
          <div className="flex justify-end">
            {isLoggedIn ? (
              <button
                type="button"
                onClick={onOpenMenu}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-sky-200 text-xs font-semibold text-slate-800 shadow-sm ring-2 ring-white/30 transition active:scale-95"
                aria-label="Open account menu"
              >
                {displayInitial}
              </button>
            ) : (
              <LoginLink />
            )}
          </div>
        </div>
      </div>

      {showCitySelector && (
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            scrolled ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
          }`}
          inert={scrolled}
        >
          <div className="overflow-hidden">
            <div className="border-b border-sky-100 bg-linear-to-r from-sky-50 via-white to-sky-50 shadow-sm shadow-slate-900/5">
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <HeaderCitySelector variant="mobile" appearance="chip" />
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <WishlistButton tone="light" />
                  <PostPropertyCta />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function TabletHeaderBar({
  scrolled,
  showCitySelector,
  sidebarOpen,
  onOpenMenu,
  accountSlot,
}: TabletHeaderBarProps) {
  return (
    <div
      className={`hidden bg-linear-to-b-navy-blue transition-shadow duration-300 md:block lg:hidden ${
        scrolled ? "shadow-lg shadow-slate-950/20" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-360 items-center gap-3 px-4 transition-[height] duration-300 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <MenuButton onOpen={onOpenMenu} expanded={sidebarOpen} tone="dark" />
        <BrandLogo />
        {showCitySelector && (
          <div className="ml-1 min-w-0 max-w-56">
            <HeaderCitySelector variant="mobile" appearance="chip" />
          </div>
        )}
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <WishlistButton tone="dark" />
          {accountSlot}
          <PostPropertyCta />
        </div>
      </div>
    </div>
  );
}
