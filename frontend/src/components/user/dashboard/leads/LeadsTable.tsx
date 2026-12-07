"use client";

import { Hash, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatSearchListingArea } from "@/components/landing/property-search/property-list/formatSearchListingArea";
import PropertyListPrice from "@/components/user/dashboard/manage-properties/PropertyListPrice";
import { formatTimeAgo } from "@/components/user/dashboard/notifications/formatTimeAgo";
import PropertyThumbnail from "@/components/user/dashboard/shared/PropertyThumbnail";
import {
  formatActivityDateTime,
  getListingTypeLabel,
  getPropertyLocation,
  getViewPropertyHref,
  humanizeSlug,
  isSearchListing,
} from "@/components/user/dashboard/shared/propertyActivityShared";
import type { UserLead } from "@/services/user/userLeads.service";
import {
  getPhoneStatusLabel,
  HIGHLIGHT_ROW_CLASS,
  LEADS_CELL_CLASS,
  LEADS_CELL_LABEL_CLASS,
  LEADS_FULL_CELL_CLASS,
  LEADS_HEADER_LAYOUT_CLASS,
  LEADS_LIST_CLASS,
  LEADS_ROW_CARD_CLASS,
  LEADS_ROW_DEFAULT_CLASS,
  LEADS_ROW_LAYOUT_CLASS,
  LEADS_TABLE_COLUMNS,
  LEADS_TABLE_MIN_WIDTH_CLASS,
} from "./leadsShared";

const chipClassName =
  "inline-flex w-fit items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200/70";

const iconBubbleClassName = (tone: string) =>
  `flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${tone}`;

const ACTION_BASE_CLASS =
  "inline-flex min-h-9 items-center justify-center rounded-xl px-3 md:px-4 text-xs font-semibold transition";

function LeadRow({ item, isHighlighted }: { item: UserLead; isHighlighted: boolean }) {
  const rowRef = useRef<HTMLLIElement>(null);
  const { property, enquirer } = item;

  useEffect(() => {
    if (isHighlighted) rowRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [isHighlighted]);

  const listing = isSearchListing(property) ? property : null;
  const typeLabel = humanizeSlug(listing?.propertySubType ?? property.propertyType);
  const bedrooms = listing?.bedrooms.length ? `${listing.bedrooms.join("-")} BHK` : null;

  return (
    <li
      ref={rowRef}
      className={`transition ${LEADS_ROW_CARD_CLASS} ${LEADS_ROW_LAYOUT_CLASS} ${
        isHighlighted ? HIGHLIGHT_ROW_CLASS : LEADS_ROW_DEFAULT_CLASS
      }`}
    >
      <div
        className={`flex min-w-0 items-start gap-3 border-b border-slate-100 pb-3 xl:border-0 xl:pb-0 ${LEADS_FULL_CELL_CLASS}`}
      >
        <PropertyThumbnail imageUrl={listing?.imageUrl ?? null} />
        <div className="min-w-0 space-y-1.5">
          <p className="wrap-break-word text-sm font-bold text-slate-900 xl:truncate" title={property.title}>
            {property.title}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {"listingNumber" in property ? (
              <span className="inline-flex items-center gap-0.5 rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-white">
                <Hash className="h-2.5 w-2.5" aria-hidden />
                {property.listingNumber}
              </span>
            ) : null}
            <span className={chipClassName}>{typeLabel}</span>
            <span className={chipClassName}>{getListingTypeLabel(property.listingType)}</span>
          </div>
          <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <span className={iconBubbleClassName("bg-rose-50 text-rose-500")}>
              <MapPin className="h-3 w-3" aria-hidden />
            </span>
            <span className="wrap-break-word xl:truncate">{getPropertyLocation(property)}</span>
          </p>
        </div>
      </div>

      <div className={LEADS_CELL_CLASS}>
        <span className={LEADS_CELL_LABEL_CLASS}>{LEADS_TABLE_COLUMNS[1]}</span>
        {listing ? (
          <>
            <PropertyListPrice item={listing} className="mt-0! text-sm!" />
            <p className="mt-1 text-xs font-medium text-slate-500">
              {[bedrooms, formatSearchListingArea(listing)].filter((part) => part && part !== "—").join(" · ") || "—"}
            </p>
          </>
        ) : (
          <p className="text-sm text-slate-400">—</p>
        )}
      </div>

      <div className={`space-y-1.5 ${LEADS_CELL_CLASS}`}>
        <span className={LEADS_CELL_LABEL_CLASS}>{LEADS_TABLE_COLUMNS[2]}</span>
        <div className="flex min-w-0 items-center gap-1.5">
          <p className="wrap-break-word text-sm font-semibold text-slate-900 xl:truncate">{enquirer.name}</p>
          {item.isNew ? (
            <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700 ring-1 ring-amber-200">
              New
            </span>
          ) : null}
        </div>
        {enquirer.mobile ? (
          <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <span className={iconBubbleClassName("bg-emerald-50 text-emerald-600")}>
              <Phone className="h-3 w-3" aria-hidden />
            </span>
            {enquirer.mobile}
          </p>
        ) : null}
        {enquirer.email ? (
          <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <span className={iconBubbleClassName("bg-sky-50 text-sky-600")}>
              <Mail className="h-3 w-3" aria-hidden />
            </span>
            <span className="min-w-0 break-all xl:truncate" title={enquirer.email}>
              {enquirer.email}
            </span>
          </p>
        ) : null}
      </div>

      <div className={LEADS_CELL_CLASS}>
        <span className={LEADS_CELL_LABEL_CLASS}>{LEADS_TABLE_COLUMNS[3]}</span>
        <p className="text-sm font-semibold text-slate-800">{formatTimeAgo(item.enquiryDate)}</p>
        <p className="mt-0.5 text-xs text-slate-500">{formatActivityDateTime(item.enquiryDate)}</p>
      </div>

      <div className={LEADS_CELL_CLASS}>
        <span className={LEADS_CELL_LABEL_CLASS}>{LEADS_TABLE_COLUMNS[4]}</span>
        <p className={`text-xs font-medium ${item.phoneRevealed ? "text-emerald-600" : "text-slate-500"}`}>
          {getPhoneStatusLabel(item.phoneRevealed)}
        </p>
      </div>

      <div className={`min-w-0 ${LEADS_FULL_CELL_CLASS}`}>
        {listing && item.isAvailable ? (
          <Link
            href={getViewPropertyHref(listing)}
            className={`${ACTION_BASE_CLASS} w-full xl:w-auto bg-linear-to-r-navy-blue text-white shadow-md hover:shadow-lg`}
          >
            View Property
          </Link>
        ) : (
          <button
            type="button"
            disabled
            title="This property is no longer available"
            className={`${ACTION_BASE_CLASS} w-full xl:w-auto cursor-not-allowed bg-slate-100 text-slate-400`}
          >
            Unavailable
          </button>
        )}
      </div>
    </li>
  );
}

type LeadsTableProps = {
  items: UserLead[];
  highlightLeadId: string | null;
};

export default function LeadsTable({ items, highlightLeadId }: LeadsTableProps) {
  return (
    <div className="scrollbar-hidden xl:overflow-x-auto xl:rounded-2xl xl:border xl:border-slate-200/90 xl:bg-white xl:shadow-sm">
      <div className={LEADS_TABLE_MIN_WIDTH_CLASS}>
        <div
          className={`border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-[12px] font-bold uppercase text-slate-500 ${LEADS_HEADER_LAYOUT_CLASS}`}
          aria-hidden
        >
          {LEADS_TABLE_COLUMNS.map((column) => (
            <span key={column}>{column}</span>
          ))}
        </div>
        <ul className={LEADS_LIST_CLASS}>
          {items.map((item) => (
            <LeadRow key={item.id} item={item} isHighlighted={item.id === highlightLeadId} />
          ))}
        </ul>
      </div>
    </div>
  );
}
