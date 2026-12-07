import { Building2, Eye, Hash, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";
import type { AdminBrochureDownload } from "@/services/master/adminBrochureDownloads.service";
import LeadPropertyDrawer from "@/components/master/leads/LeadPropertyDrawer";
import {
  chipClassName,
  DEFAULT_LISTING_TYPE_STYLE,
  formatAbsoluteTime,
  formatRelativeTime,
  getInitials,
  getPropertyDetailsHref,
  iconBubbleClassName,
  LISTING_TYPE_LABEL,
  LISTING_TYPE_STYLE,
} from "@/components/master/leads/leadsShared";
import {
  BROCHURE_DOWNLOAD_COLUMNS,
  BROCHURE_DOWNLOAD_GRID_CLASS,
  BROCHURE_DOWNLOAD_TABLE_MIN_WIDTH_CLASS,
  formatDownloadArea,
  formatDownloadPrice,
  getRowNumber,
} from "./brochureDownloadsShared";

type BrochureDownloadRowProps = {
  download: AdminBrochureDownload;
  rowNumber: number;
  onView: (download: AdminBrochureDownload) => void;
};

function BrochureDownloadRow({ download, rowNumber, onView }: BrochureDownloadRowProps) {
  const { user, property } = download;

  return (
    <li className={`border-b border-slate-100 px-5 py-4 transition last:border-b-0 hover:bg-slate-50 ${BROCHURE_DOWNLOAD_GRID_CLASS}`}>
      <p className="text-sm font-semibold text-slate-500">{rowNumber}</p>

      <div className="flex min-w-0 items-start gap-3">
        <span
          className="bg-linear-to-r-navy-blue flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-md ring-2 ring-white"
          aria-hidden
        >
          {getInitials(user.name)}
        </span>
        <div className="min-w-0 space-y-1.5">
          <p className="truncate text-sm font-bold text-slate-900">{user.name}</p>
          {user.mobile ? (
            <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <span className={iconBubbleClassName("bg-emerald-50 text-emerald-600")}>
                <Phone className="h-3 w-3" aria-hidden />
              </span>
              {user.mobile}
            </p>
          ) : null}
          {user.email ? (
            <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <span className={iconBubbleClassName("bg-sky-50 text-sky-600")}>
                <Mail className="h-3 w-3" aria-hidden />
              </span>
              <span className="truncate" title={user.email}>
                {user.email}
              </span>
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex min-w-0 items-start gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-50 to-sky-100 text-indigo-600 ring-1 ring-indigo-100"
          aria-hidden
        >
          <Building2 className="h-5 w-5" />
        </span>
        <div className="min-w-0 space-y-1.5">
          <p className="truncate text-sm font-bold text-slate-900" title={property.title}>
            <Link
              href={getPropertyDetailsHref(property.id, property.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              {property.title}
            </Link>
          </p>
          <div className="flex flex-nowrap items-center gap-1.5 whitespace-nowrap">
            <span className="inline-flex items-center gap-0.5 rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-white">
              <Hash className="h-2.5 w-2.5" aria-hidden />
              {property.listingNumber}
            </span>
            <span className={chipClassName}>{property.propertyType}</span>
            <span
              className={`${chipClassName} ${LISTING_TYPE_STYLE[property.listingType] ?? DEFAULT_LISTING_TYPE_STYLE}`}
            >
              {LISTING_TYPE_LABEL[property.listingType] ?? property.listingType}
            </span>
          </div>
          <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <span className={iconBubbleClassName("bg-rose-50 text-rose-500")}>
              <MapPin className="h-3 w-3" aria-hidden />
            </span>
            <span className="truncate">{[property.locality, property.city].filter(Boolean).join(", ")}</span>
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-900">{formatDownloadPrice(property.price)}</p>
        <p className="mt-0.5 text-xs text-slate-500">{formatDownloadArea(property.areaSqft)}</p>
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-800">{formatRelativeTime(download.downloadedAt)}</p>
        <p className="mt-0.5 text-xs text-slate-500">{formatAbsoluteTime(download.downloadedAt)}</p>
      </div>

      <div className="min-w-0">
        <button
          type="button"
          aria-label={`View details of ${property.title}`}
          title="View property details"
          onClick={() => onView(download)}
          className="group inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-100 transition hover:-translate-y-0.5 hover:bg-sky-600 hover:text-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
        >
          <Eye className="h-4.5 w-4.5" aria-hidden />
        </button>
      </div>
    </li>
  );
}

type BrochureDownloadsTableProps = {
  downloads: AdminBrochureDownload[];
  page: number;
};

export default function BrochureDownloadsTable({ downloads, page }: BrochureDownloadsTableProps) {
  const [viewing, setViewing] = useState<AdminBrochureDownload | null>(null);
  const closeDrawer = useCallback(() => setViewing(null), []);

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-slate-200/90 scrollbar-hidden bg-white shadow-sm">
        <div className={BROCHURE_DOWNLOAD_TABLE_MIN_WIDTH_CLASS}>
          <div
            className={`border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-[11.5px] font-bold uppercase tracking-wider text-slate-600 ${BROCHURE_DOWNLOAD_GRID_CLASS}`}
            aria-hidden
          >
            {BROCHURE_DOWNLOAD_COLUMNS.map((column) => (
              <span key={column}>{column}</span>
            ))}
          </div>
          <ul>
            {downloads.map((download, index) => (
              <BrochureDownloadRow
                key={download.id}
                download={download}
                rowNumber={getRowNumber(page, index)}
                onView={setViewing}
              />
            ))}
          </ul>
        </div>
      </div>
      {viewing ? (
        <LeadPropertyDrawer property={viewing.property} listedBy={viewing.property.listedBy} onClose={closeDrawer} />
      ) : null}
    </>
  );
}
