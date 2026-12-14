"use client";

import { ChevronDown, Heart, Home, HousePlus, Mail, Menu, Phone, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/shared/ui/ToastProvider";
import {
  GUEST_ACTIVITY_LINKS,
  GUEST_SECONDARY_LINKS,
  LOGGED_IN_ACTIVITY_LINKS,
  LOGGED_IN_PREMIUM_LINK,
  LOGGED_IN_PROFILE_LINK,
  HEADER_CONTACT,
  MAIN_NAV_ITEMS,
  SAVED_PROPERTIES_HREF,
  SELL_MENU_LINKS,
} from "./header-data";
import { useSavedPropertiesCount } from "@/components/landing/saved-properties/savedPropertiesStore";
import MobileSidebar from "@/components/shared/layout/MobileSidebar";
import NavMegaMenu from "@/components/shared/layout/nav-menu/NavMegaMenu";
import { NAV_MEGA_MENU_BUILDERS } from "@/components/shared/layout/nav-menu/nav-mega-menus";
import HeaderCitySelector from "@/components/shared/layout/city-selector/HeaderCitySelector";
import {
  LoginLink,
  MobileHeaderBar,
  TabletHeaderBar,
} from "@/components/shared/layout/ResponsiveHeaderBars";
import { useHeaderScrolled } from "@/components/shared/layout/useHeaderScrolled";

function FreeBadge({
  className = "",
  size = "sm",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const sizeClass = size === "md" ? "px-1.5 py-1 text-[11px]" : "px-1 py-0.5 text-[9px]";

  return (
    <span
      className={`inline-flex items-center rounded font-bold uppercase leading-none tracking-wide text-slate-900 bg-amber-400 ${sizeClass} ${className}`}
    >
      FREE
    </span>
  );
}

function NewBadge() {
  return (
    <span className="ml-1.5 inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wide text-slate-900 bg-amber-400">
      NEW
    </span>
  );
}

function PostPropertyButton({ compact = false }: { compact?: boolean }) {
  const iconSize = compact ? "h-4 w-4" : "h-[18px] w-[18px]";
  const iconPadding = compact
    ? "pl-2.5 pr-2 sm:pl-3 sm:pr-2.5"
    : "pl-3 pr-2.5 sm:pl-3.5 sm:pr-3";
  const textPadding = compact
    ? "pl-1.5 pr-2.5 sm:pl-2.5 sm:pr-4"
    : "pl-2.5 pr-4 sm:pl-3 sm:pr-5";

  return (
    <Link
      href="/post-property"
      className={`group relative inline-flex shrink-0 items-center rounded-full border border-white/20 bg-white font-semibold text-navy-blue shadow-sm transition hover:bg-slate-50 ${
        compact
          ? "h-8 text-xs sm:h-9 sm:text-sm"
          : "h-9 text-sm sm:h-10"
      }`}
    >
      <span className={`inline-flex items-center ${iconPadding}`}>
        <HousePlus className={iconSize} strokeWidth={2} aria-hidden />
      </span>
      <span className="h-4 w-px shrink-0 bg-slate-300" aria-hidden />
      <span className={`inline-flex items-center whitespace-nowrap ${textPadding}`}>
        Post Property
      </span>
      <FreeBadge className="absolute -right-1 -top-2 sm:-right-1.5 sm:-top-2.5" />
    </Link>
  );
}

function SavedPropertiesLink() {
  const count = useSavedPropertiesCount();
  const badgeLabel = count > 99 ? "99+" : String(count);

  return (
    <Link
      href={SAVED_PROPERTIES_HREF}
      className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/10 sm:h-10 sm:w-10"
      aria-label={`Shortlisted properties (${count})`}
    >
      <Heart className="h-6 w-6 sm:h-6 sm:w-6" strokeWidth={2} aria-hidden />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 inline-flex min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold leading-4 text-white">
          {badgeLabel}
        </span>
      )}
    </Link>
  );
}

function UserAvatar({
  initial,
  size = "md",
}: {
  initial: string;
  size?: "sm" | "md";
}) {
  const sizeClass = size === "sm" ? "h-7 w-7 text-xs" : "h-8 w-8 text-sm";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-sky-200 font-semibold text-slate-800 ${sizeClass}`}
    >
      {initial}
    </span>
  );
}

function GuestDropdown({ onClose }: { onClose: () => void }) {
  const router = useRouter();

  return (
    <div className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-lg border border-slate-200 bg-white py-2 shadow-xl sm:w-60">
      <MenuSectionDivider label="My Activity" />

      <ul>
        {GUEST_ACTIVITY_LINKS.map((link) => (
          <li key={link.label}>
            <ProfileMenuLink
              href={link.href}
              label={link.label}
              badge={link.badge}
              onClose={onClose}
              requireLogin
            />
          </li>
        ))}
      </ul>

      <div className="mx-4 border-t border-slate-200" />

      <ul>
        {GUEST_SECONDARY_LINKS.map((link) => (
          <li key={link.label}>
            <ProfileMenuLink
              href={link.href}
              label={link.label}
              badge={link.badge}
              onClose={onClose}
              requireLogin
            />
          </li>
        ))}
      </ul>

      <div className="p-4 pt-2">
        <button
          type="button"
          onClick={() => {
            onClose();
            router.push("/login");
          }}
          className="w-full cursor-pointer rounded-lg bg-linear-to-r-navy-blue py-3 text-sm font-semibold text-white transition hover:opacity-95"
        >
          Login / Sign Up
        </button>
      </div>
    </div>
  );
}

function MenuSectionDivider({ label }: { label: string }) {
  return (
    <div className="relative px-4 py-3">
      <div className="border-t border-slate-200" aria-hidden />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-xs font-medium text-slate-500">
        {label}
      </span>
    </div>
  );
}

function ProfileMenuLink({
  href,
  label,
  badge,
  onClose,
  requireLogin = false,
}: {
  href: string;
  label: string;
  badge?: "NEW";
  onClose: () => void;
  requireLogin?: boolean;
}) {
  const router = useRouter();
  const className =
    "flex w-full items-center px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-sky-700";

  if (requireLogin) {
    return (
      <button
        type="button"
        onClick={() => {
          onClose();
          router.push("/login");
        }}
        className={`${className} cursor-pointer text-left`}
      >
        {label}
        {badge === "NEW" && <NewBadge />}
      </button>
    );
  }

  return (
    <Link href={href} onClick={onClose} className={className}>
      {label}
      {badge === "NEW" && <NewBadge />}
    </Link>
  );
}

function LoggedInDropdown({
  userName,
  onClose,
  onLogout,
}: {
  userName: string;
  onClose: () => void;
  onLogout: () => void;
}) {
  return (
    <div className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-lg border border-slate-200 bg-white py-2 shadow-xl sm:w-60">
      <p className="px-4 pb-2 pt-1 text-sm font-semibold text-slate-800 cursor-pointer hover:bg-slate-50 hover:text-sky-700">
        Hi, {userName}
      </p>

      <ProfileMenuLink
        href={LOGGED_IN_PREMIUM_LINK.href}
        label={LOGGED_IN_PREMIUM_LINK.label}
        badge={LOGGED_IN_PREMIUM_LINK.badge}
        onClose={onClose}
      />

      <MenuSectionDivider label="My Activity" />

      <ul>
        {LOGGED_IN_ACTIVITY_LINKS.map((link) => (
          <li key={link.label}>
            <ProfileMenuLink
              href={link.href}
              label={link.label}
              badge={link.badge}
              onClose={onClose}
            />
          </li>
        ))}
      </ul>

      <div className="mx-4 border-t border-slate-200" />

      <div className="py-3">
        <ProfileMenuLink
          href={LOGGED_IN_PROFILE_LINK.href}
          label={LOGGED_IN_PROFILE_LINK.label}
          onClose={onClose}
        />
      </div>

      <div className="mx-4 border-t border-slate-200" />

      <div className="p-4 pt-2">
        <button
          type="button"
          onClick={() => {
            onClose();
            onLogout();
          }}
          className="w-full cursor-pointer rounded-lg bg-linear-to-r-navy-blue py-3 text-sm font-semibold text-white transition hover:opacity-95"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}

function UserMenuTrigger({
  isLoggedIn,
  displayInitial,
}: {
  isLoggedIn: boolean;
  displayInitial: string;
}) {
  return (
    <>
      <span className="inline-flex items-center pl-2.5 pr-2 sm:pl-3 sm:pr-2.5">
        <Menu className="h-4 w-4 text-navy-blue" strokeWidth={2} aria-hidden />
      </span>
      <span className="h-4 w-px shrink-0 bg-slate-300" aria-hidden />
      <span className="inline-flex items-center pl-2 pr-2.5 sm:pl-2.5 sm:pr-3">
        {isLoggedIn ? (
          <UserAvatar initial={displayInitial} size="sm" />
        ) : (
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-black rounded-full bg-sky-200">
            <User className="h-4 w-4 text-black" strokeWidth={2} aria-hidden />
          </span>
        )}
      </span>
    </>
  );
}

function DesktopUserMenu({
  isLoggedIn,
  userName,
  displayInitial,
  onLogout,
  avatarOnly = false,
}: {
  isLoggedIn: boolean;
  userName: string;
  displayInitial: string;
  onLogout: () => void;
  avatarOnly?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        close();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, close]);

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={
          avatarOnly
            ? "inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-sky-200 text-xs font-semibold text-slate-800 shadow-sm ring-2 ring-white/30 transition active:scale-95"
            : "inline-flex h-8 shrink-0 cursor-pointer items-center rounded-full border border-white/20 bg-white font-semibold text-navy-blue shadow-sm transition hover:bg-slate-50 sm:h-9"
        }
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={isLoggedIn ? `Account menu for ${userName}` : "Open account menu"}
      >
        {avatarOnly ? (
          displayInitial
        ) : (
          <UserMenuTrigger isLoggedIn={isLoggedIn} displayInitial={displayInitial} />
        )}
      </button>

      {open &&
        (isLoggedIn ? (
          <LoggedInDropdown
            userName={userName}
            onClose={close}
            onLogout={onLogout}
          />
        ) : (
          <GuestDropdown onClose={close} />
        ))}
    </div>
  );
}

function SellMenu({ onNavigate }: { onNavigate: () => void }) {
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const itemClass =
    "flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium whitespace-nowrap text-slate-700 transition hover:bg-sky-50 hover:text-sky-700";

  return (
    <div
      role="menu"
      aria-label="Sell"
      className="absolute left-0 top-full z-50 w-56 rounded-b-2xl rounded-tr-2xl border border-gray-300 bg-white p-3 shadow-2xl shadow-slate-900/25"
    >
      <ul className="space-y-0.5">
        {SELL_MENU_LINKS.map((link) => {
          const content = (
            <>
              {link.label}
              {link.badge === "FREE" && <FreeBadge size="sm" />}
            </>
          );

          if (link.requireLogin) {
            return (
              <li key={link.label}>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onNavigate();
                    router.push(isLoggedIn ? link.href : "/login");
                  }}
                  className={itemClass}
                >
                  {content}
                </button>
              </li>
            );
          }

          return (
            <li key={link.label}>
              <Link href={link.href} role="menuitem" onClick={onNavigate} className={itemClass}>
                {content}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function MainNavItem({ item }: { item: (typeof MAIN_NAV_ITEMS)[number] }) {
  const [open, setOpen] = useState(false);
  const buildColumns = NAV_MEGA_MENU_BUILDERS[item.label];
  const isSell = item.label === "Sell";
  const hideChevron = item.label === "About us" || item.label === "Contact Us";
  const hasMegaMenu = Boolean(buildColumns) || isSell;

  return (
    <div
      className="relative flex h-full items-start"
      onMouseEnter={() => hasMegaMenu && setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={item.href}
        aria-haspopup={hasMegaMenu || undefined}
        aria-expanded={hasMegaMenu ? open : undefined}
        className={`mt-1 inline-flex items-center gap-1 px-3 font-medium transition ${
          open
            ? "relative z-60 h-[calc(100%-0.25rem+1px)] rounded-t-lg border border-b-0 border-gray-300 bg-white text-sky-600 shadow-[0_-2px_10px_rgba(15,23,42,0.12)]"
            : "h-[calc(100%-0.25rem)] border border-transparent text-slate-700 hover:text-sky-600"
        }`}
      >
        {item.label}
        {item.badge && <NewBadge />}
        {!hideChevron && (
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180 text-sky-500" : "text-slate-400"}`}
            aria-hidden
          />
        )}
      </Link>
      {buildColumns && open && (
        <NavMegaMenu
          label={item.label}
          buildColumns={buildColumns}
          onNavigate={() => setOpen(false)}
        />
      )}
      {isSell && open && <SellMenu onNavigate={() => setOpen(false)} />}
    </div>
  );
}

function useElementHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setHeight(node.offsetHeight));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, height };
}

type HeaderProps = {
  fixed?: boolean;
  compact?: boolean;
  showCitySelector?: boolean;
  searchSlot?: ReactNode;
};

export default function Header({
  fixed = false,
  compact = false,
  showCitySelector = false,
  searchSlot,
}: HeaderProps) {
  const { isLoggedIn, userName, displayInitial, logout } = useAuth();
  const { showToast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const scrolled = useHeaderScrolled();
  const { ref: headerRef, height: headerHeight } = useElementHeight<HTMLElement>();
  const pathname = usePathname();
  const isShaped = scrolled && pathname === "/";
  const openSidebar = useCallback(() => setSidebarOpen(true), []);
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const handleLogout = () => {
    logout();
    showToast("Signed out successfully.");
    setSidebarOpen(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`top-0 z-50 w-full bg-white ${fixed ? "fixed inset-x-0" : "sticky"}`}
      >
        {!compact && (
          <div
            className={`hidden bg-white text-navy-blue transition-[grid-template-rows] duration-300 ease-out md:grid ${
              scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
            }`}
            aria-hidden={scrolled}
          >
            <div className="overflow-hidden">
              <div className="mx-auto flex h-8 max-w-360 items-center justify-end gap-4 px-3 text-xs sm:h-9 sm:gap-6 sm:px-4 sm:text-sm lg:px-6">
                <Link
                  href={`mailto:${HEADER_CONTACT.email}`}
                  target="_blank"
                  tabIndex={scrolled ? -1 : undefined}
                  className="inline-flex items-center gap-1.5 transition hover:text-navy-blue/80"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden />
                  <span className="truncate">{HEADER_CONTACT.email}</span>
                </Link>
                <Link
                  href={`tel:${HEADER_CONTACT.phoneHref}`}
                  target="_blank"
                  tabIndex={scrolled ? -1 : undefined}
                  className="inline-flex shrink-0 items-center gap-1.5 transition hover:text-navy-blue/80"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden />
                  {HEADER_CONTACT.phoneDisplay}
                </Link>
              </div>
            </div>
          </div>
        )}

        <MobileHeaderBar
          scrolled={scrolled}
          showCitySelector={showCitySelector}
          sidebarOpen={sidebarOpen}
          onOpenMenu={openSidebar}
          isLoggedIn={isLoggedIn}
          displayInitial={displayInitial}
        />
        <TabletHeaderBar
          scrolled={scrolled}
          showCitySelector={showCitySelector}
          sidebarOpen={sidebarOpen}
          onOpenMenu={openSidebar}
          accountSlot={
            isLoggedIn ? (
              <DesktopUserMenu
                isLoggedIn={isLoggedIn}
                userName={userName}
                displayInitial={displayInitial}
                onLogout={handleLogout}
                avatarOnly
              />
            ) : (
              <LoginLink />
            )
          }
        />

        {/* Desktop primary bar */}
        <div
          className={`hidden bg-linear-to-b-navy-blue py-1 shadow-md shadow-slate-950/10 transition-all duration-300 ease-out lg:block ${
            isShaped ? "rounded-b-[60px]" : "rounded-none"
          }`}
        >
          <div
            className={`mx-auto flex h-14 max-w-360 items-center justify-between gap-3 transition-[padding] duration-300 ${
              isShaped ? "px-8" : "px-4"
            }`}
          >
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/25">
                  <Home className="h-4 w-4 text-sky-300" aria-hidden />
                </span>
                <span className="font-display text-2xl font-bold tracking-tight text-white">
                  Lokesha
                </span>
              </Link>
              {showCitySelector && <HeaderCitySelector />}
            </div>

            {searchSlot && (
              <div className="mx-2 min-w-0 max-w-3xl flex-1">
                {searchSlot}
              </div>
            )}

            {/* Right actions */}
            <div className="flex shrink-0 items-center justify-end gap-4">
              {isLoggedIn && <SavedPropertiesLink />}

              <div>
                <DesktopUserMenu
                  isLoggedIn={isLoggedIn}
                  userName={userName}
                  displayInitial={displayInitial}
                  onLogout={handleLogout}
                />
              </div>

              <PostPropertyButton compact />
            </div>
          </div>
        </div>

        {searchSlot && (
          <div className="bg-[#12192b] px-3 pb-2 md:px-4 lg:hidden">
            <div className="mx-auto max-w-360">{searchSlot}</div>
          </div>
        )}

        {!compact && (
          <nav
            className="relative hidden border-b border-slate-200 bg-white lg:block"
            aria-label="Main navigation"
          >
            <div className="mx-auto flex h-11 max-w-360 items-center gap-6 px-6">
              {MAIN_NAV_ITEMS.map((item) => (
                <MainNavItem key={item.label} item={item} />
              ))}
            </div>
          </nav>
        )}
      </header>
      {fixed && <div aria-hidden className="shrink-0" style={{ height: headerHeight }} />}

      <MobileSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isLoggedIn={isLoggedIn}
        userName={userName}
        displayInitial={displayInitial}
        onLogout={handleLogout}
      />
    </>
  );
}
