"use client";

import { CalendarDays, FileText, Mail, MapPin, Phone, Trash2 } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import type { AdminContactEnquiry } from "@/services/master/adminContactEnquiries.service";
import {
  formatAbsoluteTime,
  formatRelativeTime,
  getInitials,
  HIGHLIGHT_ROW_CLASS,
  iconBubbleClassName,
} from "@/components/master/leads/leadsShared";
import {
  CONTACT_ENQUIRY_COLUMNS,
  CONTACT_ENQUIRY_GRID_CLASS,
  CONTACT_ENQUIRY_TABLE_MIN_WIDTH_CLASS,
} from "./contactEnquiriesShared";

type EnquiryItemProps = {
  enquiry: AdminContactEnquiry;
  isHighlighted: boolean;
  onDelete: (enquiry: AdminContactEnquiry) => void;
};

const NOT_PROVIDED = "Not provided";

// Scrolls the highlighted row into view once it renders
function useScrollIntoView(isHighlighted: boolean) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (isHighlighted) ref.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [isHighlighted]);

  return ref;
}

function DeleteButton({ enquiry, onDelete }: Pick<EnquiryItemProps, "enquiry" | "onDelete">) {
  return (
    <button
      type="button"
      onClick={() => onDelete(enquiry)}
      aria-label={`Delete enquiry from ${enquiry.fullName}`}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-red-200 text-red-600 transition hover:bg-red-50"
    >
      <Trash2 className="h-4 w-4" aria-hidden />
    </button>
  );
}

function EmailLink({ email }: { email: string | null }) {
  if (!email) return <span className="text-slate-400">{NOT_PROVIDED}</span>;

  return (
    <a href={`mailto:${email}`} className="truncate hover:text-sky-700 hover:underline" title={email}>
      {email}
    </a>
  );
}

function ContactDetails({ enquiry }: Pick<EnquiryItemProps, "enquiry">) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <span
        className="bg-linear-to-r-navy-blue flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-md ring-2 ring-white"
        aria-hidden
      >
        {getInitials(enquiry.fullName)}
      </span>
      <div className="min-w-0 space-y-1.5">
        <p className="truncate text-sm font-bold text-slate-900" title={enquiry.fullName}>
          {enquiry.fullName}
        </p>
        <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <span className={iconBubbleClassName("bg-emerald-50 text-emerald-600")}>
            <Phone className="h-3 w-3" aria-hidden />
          </span>
          <a href={`tel:${enquiry.mobileNumber}`} className="hover:text-sky-700 hover:underline">
            {enquiry.mobileNumber}
          </a>
        </p>
        <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <span className={iconBubbleClassName("bg-sky-50 text-sky-600")}>
            <Mail className="h-3 w-3" aria-hidden />
          </span>
          <EmailLink email={enquiry.email} />
        </p>
      </div>
    </div>
  );
}

function CityText({ city }: { city: string | null }) {
  if (!city) return <span className="text-sm text-slate-400">{NOT_PROVIDED}</span>;

  return (
    <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
      <span className={iconBubbleClassName("bg-rose-50 text-rose-500")}>
        <MapPin className="h-3 w-3" aria-hidden />
      </span>
      <span className="min-w-0 wrap-break-word">{city}</span>
    </p>
  );
}

function EnquiryRow({ enquiry, isHighlighted, onDelete }: EnquiryItemProps) {
  const rowRef = useScrollIntoView(isHighlighted);

  return (
    <li
      ref={rowRef}
      className={`border-b border-slate-100 px-5 py-4 transition last:border-b-0 ${
        isHighlighted ? HIGHLIGHT_ROW_CLASS : "hover:bg-slate-50"
      } ${CONTACT_ENQUIRY_GRID_CLASS}`}
    >
      <ContactDetails enquiry={enquiry} />

      <p
        className="line-clamp-4 min-w-0 whitespace-pre-line wrap-break-word text-sm text-slate-700"
        title={enquiry.message}
      >
        {enquiry.message}
      </p>

      <div className="min-w-0">
        <CityText city={enquiry.city} />
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-800">{formatRelativeTime(enquiry.createdAt)}</p>
        <p className="mt-0.5 text-xs text-slate-500">{formatAbsoluteTime(enquiry.createdAt)}</p>
      </div>

      <div className="min-w-0">
        <DeleteButton enquiry={enquiry} onDelete={onDelete} />
      </div>
    </li>
  );
}

type CardTileProps = { title: string; icon?: ReactNode; className?: string; children: ReactNode };

function CardTile({ title, icon, className = "", children }: CardTileProps) {
  return (
    <div className={`min-w-0 rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-200/70 ${className}`}>
      <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
        {icon}
        {title}
      </p>
      <div className="text-xs font-medium text-slate-800">{children}</div>
    </div>
  );
}

const tileIconClassName = "h-3 w-3 text-slate-600";

function EnquiryCard({ enquiry, isHighlighted, onDelete }: EnquiryItemProps) {
  const cardRef = useScrollIntoView(isHighlighted);

  return (
    <li
      ref={cardRef}
      className={`space-y-2.5 rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 p-3 shadow-md shadow-slate-200/70 ${
        isHighlighted ? "bg-sky-50 ring-2 ring-sky-300" : "bg-white"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span
          className="bg-linear-to-r-navy-blue flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white shadow-md"
          aria-hidden
        >
          {getInitials(enquiry.fullName)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold text-slate-900">{enquiry.fullName}</p>
          <p className="text-[11px] text-slate-500">{formatRelativeTime(enquiry.createdAt)}</p>
        </div>
        <DeleteButton enquiry={enquiry} onDelete={onDelete} />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <CardTile title="Phone" icon={<Phone className={tileIconClassName} aria-hidden />}>
          <a href={`tel:${enquiry.mobileNumber}`}>{enquiry.mobileNumber}</a>
        </CardTile>
        <CardTile title="Date" icon={<CalendarDays className={tileIconClassName} aria-hidden />}>
          {formatAbsoluteTime(enquiry.createdAt)}
        </CardTile>
        <CardTile title="Email" icon={<Mail className={tileIconClassName} aria-hidden />} className="col-span-2">
          <span className="break-all">
            <EmailLink email={enquiry.email} />
          </span>
        </CardTile>
        <div className="col-span-2 min-w-0 rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-200/70">
          <CityText city={enquiry.city} />
        </div>
        <CardTile title="Message" icon={<FileText className={tileIconClassName} aria-hidden />} className="col-span-2">
          <p className="whitespace-pre-line wrap-break-word font-normal leading-relaxed text-slate-700">
            {enquiry.message}
          </p>
        </CardTile>
      </div>
    </li>
  );
}

type ContactEnquiriesTableProps = {
  enquiries: AdminContactEnquiry[];
  highlightEnquiryId: string | null;
  onDelete: (enquiry: AdminContactEnquiry) => void;
};

export default function ContactEnquiriesTable({ enquiries, highlightEnquiryId, onDelete }: ContactEnquiriesTableProps) {
  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-slate-200/90 scrollbar-hidden bg-white shadow-sm lg:block">
        <div className={CONTACT_ENQUIRY_TABLE_MIN_WIDTH_CLASS}>
          <div
            className={`border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-bold text-slate-600 ${CONTACT_ENQUIRY_GRID_CLASS}`}
            aria-hidden
          >
            {CONTACT_ENQUIRY_COLUMNS.map((column) => (
              <span key={column}>{column}</span>
            ))}
          </div>
          <ul>
            {enquiries.map((enquiry) => (
              <EnquiryRow
                key={enquiry.id}
                enquiry={enquiry}
                isHighlighted={enquiry.id === highlightEnquiryId}
                onDelete={onDelete}
              />
            ))}
          </ul>
        </div>
      </div>

      <ul className="space-y-3 lg:hidden">
        {enquiries.map((enquiry) => (
          <EnquiryCard
            key={enquiry.id}
            enquiry={enquiry}
            isHighlighted={enquiry.id === highlightEnquiryId}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </>
  );
}
