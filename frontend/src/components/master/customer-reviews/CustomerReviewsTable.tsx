import { CalendarDays, FileText, Mail, Phone, Star } from "lucide-react";
import type { ReactNode } from "react";
import type { AdminCustomerReview } from "@/services/master/adminCustomerReviews.service";
import { formatAbsoluteTime, formatRelativeTime, getInitials } from "@/components/master/leads/leadsShared";
import {
  CUSTOMER_REVIEW_COLUMNS,
  CUSTOMER_REVIEW_GRID_CLASS,
  CUSTOMER_REVIEW_TABLE_MIN_WIDTH_CLASS,
  MAX_RATING,
} from "./customerReviewsShared";

const NO_DESCRIPTION = "No description";

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${rating} out of ${MAX_RATING} stars`}>
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <Star
          key={index}
          className={`h-4 w-4 ${index < rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`}
          aria-hidden
        />
      ))}
    </span>
  );
}

function Description({ description }: { description: string | null }) {
  if (!description) return <span className="text-slate-400">{NO_DESCRIPTION}</span>;

  return description;
}

function ReviewRow({ review }: { review: AdminCustomerReview }) {
  return (
    <li className={`border-b border-slate-100 px-5 py-4 transition last:border-b-0 hover:bg-slate-50 ${CUSTOMER_REVIEW_GRID_CLASS}`}>
      <div className="flex min-w-0 items-center gap-3">
        <span
          className="bg-linear-to-r-navy-blue flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-md ring-2 ring-white"
          aria-hidden
        >
          {getInitials(review.name)}
        </span>
        <p className="truncate text-sm font-bold text-slate-900" title={review.name}>
          {review.name}
        </p>
      </div>

      <a
        href={`mailto:${review.email}`}
        className="truncate text-sm text-slate-700 hover:text-sky-700 hover:underline"
        title={review.email}
      >
        {review.email}
      </a>

      <a href={`tel:${review.mobileNumber}`} className="text-sm text-slate-700 hover:text-sky-700 hover:underline">
        {review.mobileNumber}
      </a>

      <StarRating rating={review.rating} />

      <p className="line-clamp-4 min-w-0 whitespace-pre-line wrap-break-word text-sm text-slate-700" title={review.description ?? undefined}>
        <Description description={review.description} />
      </p>

      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-800">{formatRelativeTime(review.createdAt)}</p>
        <p className="mt-0.5 text-xs text-slate-500">{formatAbsoluteTime(review.createdAt)}</p>
      </div>
    </li>
  );
}

type CardTileProps = { title: string; icon: ReactNode; className?: string; children: ReactNode };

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

function ReviewCard({ review }: { review: AdminCustomerReview }) {
  return (
    <li className="space-y-2.5 rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 bg-white p-3 shadow-md shadow-slate-200/70">
      <div className="flex items-center gap-2.5">
        <span
          className="bg-linear-to-r-navy-blue flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white shadow-md"
          aria-hidden
        >
          {getInitials(review.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold text-slate-900">{review.name}</p>
          <p className="text-[11px] text-slate-500">{formatRelativeTime(review.createdAt)}</p>
        </div>
        <StarRating rating={review.rating} />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <CardTile title="Phone" icon={<Phone className={tileIconClassName} aria-hidden />}>
          <a href={`tel:${review.mobileNumber}`}>{review.mobileNumber}</a>
        </CardTile>
        <CardTile title="Date" icon={<CalendarDays className={tileIconClassName} aria-hidden />}>
          {formatAbsoluteTime(review.createdAt)}
        </CardTile>
        <CardTile title="Email" icon={<Mail className={tileIconClassName} aria-hidden />} className="col-span-2">
          <a href={`mailto:${review.email}`} className="break-all">
            {review.email}
          </a>
        </CardTile>
        <CardTile title="Review" icon={<FileText className={tileIconClassName} aria-hidden />} className="col-span-2">
          <p className="whitespace-pre-line wrap-break-word font-normal leading-relaxed text-slate-700">
            <Description description={review.description} />
          </p>
        </CardTile>
      </div>
    </li>
  );
}

export default function CustomerReviewsTable({ reviews }: { reviews: AdminCustomerReview[] }) {
  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-slate-200/90 scrollbar-hidden bg-white shadow-sm lg:block">
        <div className={CUSTOMER_REVIEW_TABLE_MIN_WIDTH_CLASS}>
          <div
            className={`border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-bold text-slate-600 ${CUSTOMER_REVIEW_GRID_CLASS}`}
            aria-hidden
          >
            {CUSTOMER_REVIEW_COLUMNS.map((column) => (
              <span key={column}>{column}</span>
            ))}
          </div>
          <ul>
            {reviews.map((review) => (
              <ReviewRow key={review.id} review={review} />
            ))}
          </ul>
        </div>
      </div>

      <ul className="space-y-3 lg:hidden">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ul>
    </>
  );
}
