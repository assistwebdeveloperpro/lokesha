import { CalendarPlus, Crown, Gift } from "lucide-react";
import type { UserSubscription } from "@/services/shared/userSubscription.service";
import { SOURCE_LABELS, SUBSCRIPTION_STATUS_TONES, formatDate, plural } from "./subscriptionShared";

type HistoryListProps = {
  subscriptions: UserSubscription[];
  // Admin only: shown on subscriptions that are still running
  onExtend?: (subscription: UserSubscription) => void;
};

function HistoryItem({ subscription, onExtend }: { subscription: UserSubscription; onExtend?: HistoryListProps["onExtend"] }) {
  const isFree = subscription.source === "admin_grant";
  const Icon = isFree ? Gift : Crown;
  const tone = SUBSCRIPTION_STATUS_TONES[subscription.status];

  return (
    <li className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:px-5">
      <div className="flex min-w-[200px] flex-1 items-center gap-3">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${isFree ? "bg-emerald-50 text-emerald-600" : "bg-sky-50 text-sky-600"}`}>
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-800">{subscription.packageTitle}</p>
          <p className="text-xs font-medium text-slate-500">{SOURCE_LABELS[subscription.source]}</p>
        </div>
      </div>

      <div className="min-w-[150px]">
        <p className="text-sm font-semibold text-slate-800">{plural(subscription.additionalListings, "additional listing")}</p>
        <p className="text-xs font-medium text-slate-500">{plural(subscription.durationMonths, "month")}</p>
      </div>

      <div className="min-w-[170px]">
        <p className="text-sm font-semibold text-slate-800">{formatDate(subscription.startsAt)}</p>
        <p className="text-xs font-medium text-slate-500">Ends {formatDate(subscription.expiresAt)}</p>
      </div>

      <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${tone.className}`}>{tone.label}</span>

      {onExtend && subscription.status === "active" ? (
        <button
          type="button"
          onClick={() => onExtend(subscription)}
          className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
        >
          <CalendarPlus className="h-3.5 w-3.5" aria-hidden />
          Extend
        </button>
      ) : null}
    </li>
  );
}

export default function SubscriptionHistoryList({ subscriptions, onExtend }: HistoryListProps) {
  return (
    <ul className="space-y-3">
      {subscriptions.map((subscription) => (
        <HistoryItem key={subscription.id} subscription={subscription} onExtend={onExtend} />
      ))}
    </ul>
  );
}
