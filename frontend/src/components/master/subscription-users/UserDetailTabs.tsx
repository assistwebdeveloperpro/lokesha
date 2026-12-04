"use client";

import PagedSection from "@/components/user/dashboard/subscription/PagedSection";
import { PropertyLeadUsageSkeleton } from "@/components/user/dashboard/subscription/PackageUsageSkeletons";
import PropertyLeadUsageList from "@/components/user/dashboard/subscription/PropertyLeadUsageList";
import SubscriptionHistoryList from "@/components/user/dashboard/subscription/SubscriptionHistoryList";
import SubscriptionHistorySkeleton from "@/components/user/dashboard/subscription/SubscriptionHistorySkeleton";
import { fetchUserActions, fetchUserPayments, fetchUserProperties, fetchUserSubscriptionHistory } from "@/services/master/adminSubscription.service";
import type { PaymentRecord, UserSubscription } from "@/services/shared/userSubscription.service";
import AdminActionsList from "./AdminActionsList";
import AdminPaymentsList from "./AdminPaymentsList";
import { ActionsListSkeleton, PaymentsListSkeleton } from "./UserDetailSkeletons";
import { useAdminPagedList } from "./useAdminPagedList";

type TabProps = { userId: string; refreshKey: number };

const PAYMENTS_ERROR = "We could not load the payments. Please try again.";
const SUBSCRIPTIONS_ERROR = "We could not load the subscriptions. Please try again.";
const PROPERTIES_ERROR = "We could not load the properties. Please try again.";
const ACTIONS_ERROR = "We could not load the admin actions. Please try again.";

export function PaymentsTab({ userId, refreshKey, onRefund }: TabProps & { onRefund: (payment: PaymentRecord) => void }) {
  const { page, items, total, isLoading, error, changePage, reload } = useAdminPagedList(fetchUserPayments, userId, PAYMENTS_ERROR, refreshKey);

  return (
    <PagedSection
      isLoading={isLoading}
      error={error}
      total={total}
      page={page}
      skeleton={<PaymentsListSkeleton />}
      emptyTitle="No payments"
      emptyText="This user has not bought a package yet."
      onRetry={reload}
      onPageChange={changePage}
    >
      <AdminPaymentsList payments={items} onRefund={onRefund} />
    </PagedSection>
  );
}

export function SubscriptionsTab({ userId, refreshKey, onExtend }: TabProps & { onExtend: (subscription: UserSubscription) => void }) {
  const { page, items, total, isLoading, error, changePage, reload } = useAdminPagedList(
    fetchUserSubscriptionHistory,
    userId,
    SUBSCRIPTIONS_ERROR,
    refreshKey,
  );

  return (
    <PagedSection
      isLoading={isLoading}
      error={error}
      total={total}
      page={page}
      skeleton={<SubscriptionHistorySkeleton />}
      emptyTitle="No subscriptions"
      emptyText="Every package this user has had will be listed here."
      onRetry={reload}
      onPageChange={changePage}
    >
      <SubscriptionHistoryList subscriptions={items} onExtend={onExtend} />
    </PagedSection>
  );
}

export function PropertiesTab({ userId, refreshKey }: TabProps) {
  const { page, items, total, isLoading, error, changePage, reload } = useAdminPagedList(fetchUserProperties, userId, PROPERTIES_ERROR, refreshKey);

  return (
    <PagedSection
      isLoading={isLoading}
      error={error}
      total={total}
      page={page}
      skeleton={<PropertyLeadUsageSkeleton />}
      emptyTitle="No properties"
      emptyText="The listings this user has published and their leads are shown here."
      onRetry={reload}
      onPageChange={changePage}
    >
      <PropertyLeadUsageList properties={items} />
    </PagedSection>
  );
}

export function ActionsTab({ userId, refreshKey }: TabProps) {
  const { page, items, total, isLoading, error, changePage, reload } = useAdminPagedList(fetchUserActions, userId, ACTIONS_ERROR, refreshKey);

  return (
    <PagedSection
      isLoading={isLoading}
      error={error}
      total={total}
      page={page}
      skeleton={<ActionsListSkeleton />}
      emptyTitle="No admin actions"
      emptyText="Grants, extensions and refunds made for this user are recorded here."
      onRetry={reload}
      onPageChange={changePage}
    >
      <AdminActionsList actions={items} />
    </PagedSection>
  );
}
