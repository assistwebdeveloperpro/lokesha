import { CalendarDays, Crown, Gift, Infinity as InfinityIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { UserSubscription } from "@/services/shared/userSubscription.service";
import { SOURCE_LABELS, formatDate, formatDaysLeft, plural } from "./subscriptionShared";

const URGENT_DAYS = 7;

type CurrentSubscriptionCardProps = {
  subscription: UserSubscription;
  footer?: ReactNode;
};

export default function CurrentSubscriptionCard({ subscription, footer }: CurrentSubscriptionCardProps) {
  const isGrant = subscription.source === "admin_grant";
  const Icon = isGrant ? Gift : Crown;
  const isEndingSoon = subscription.daysLeft <= URGENT_DAYS;

  return (
    <li className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${isGrant ? "bg-emerald-50 text-emerald-600" : "bg-sky-50 text-sky-600"}`}>
            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-slate-800">{subscription.packageTitle}</h3>
            <p className="text-xs font-medium text-slate-500">{SOURCE_LABELS[subscription.source]}</p>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
            isEndingSoon ? "bg-amber-50 text-amber-700 ring-amber-200" : "bg-emerald-50 text-emerald-700 ring-emerald-200"
          }`}
        >
          {formatDaysLeft(subscription.daysLeft)}
        </span>
      </div>

      <dl className="mt-5 grid gap-3 text-sm md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
        <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 px-3.5 py-3">
          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden />
          <div className="min-w-0">
            <dt className="text-xs font-medium text-slate-500">Valid</dt>
            <dd className="text-sm font-semibold tabular-nums text-slate-800">
              {formatDate(subscription.startsAt)} – {formatDate(subscription.expiresAt)}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 px-3.5 py-3">
          <InfinityIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden />
          <div>
            <dt className="text-xs font-medium text-slate-500">Additional listings</dt>
            <dd className="font-semibold text-slate-800">
              {plural(subscription.additionalListings, "listing")} · Unlimited leads
            </dd>
          </div>
        </div>
      </dl>

      {footer ? <div className="mt-4 flex justify-end border-t border-slate-100 pt-4">{footer}</div> : null}
    </li>
  );
}
