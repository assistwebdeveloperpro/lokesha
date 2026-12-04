// Every repository below runs for real against a connection that only records SQL, so a query that
// cannot be built fails here and the delicate ones are checked clause by clause
jest.mock("../../../../config/db", () => {
  const { createSqlCaptureDb } = require("../test-utils/sql-capture-db");
  const capture = createSqlCaptureDb();
  return { db: capture.db, capture };
});

const { db, capture } = require("../../../../config/db");
const subscriptionRepository = require("./subscription.repository");
const orderRepository = require("./subscription-order.repository");
const invoiceRepository = require("./subscription-invoice.repository");
const expiryRepository = require("./subscription-expiry.repository");
const recoveryRepository = require("./subscription-recovery.repository");
const overviewRepository = require("../../../user/dashboard/user-subscription/user-subscription-overview.repository");
const userSubscriptionRepository = require("../../../user/dashboard/user-subscription/user-subscription.repository");
const packagesRepository = require("../../../master/dashboard/subscription-packages/subscription-packages.repository");
const settingsRepository = require("../../../master/dashboard/subscription-settings/subscription-settings.repository");
const actionsRepository = require("../../../master/dashboard/subscription-actions/subscription-actions.repository");
const webhookRepository = require("../../../landing/razorpay-webhook/razorpay-webhook.repository");
const usersRepository = require("../../../master/dashboard/subscription-users/subscription-users.repository");
const transactionsRepository = require("../../../master/dashboard/subscription-transactions/subscription-transactions.repository");
const reportsRepository = require("../../../master/dashboard/subscription-reports/subscription-reports.repository");
const leadsRepository = require("../../../master/dashboard/leads/leads.repository");

const NOW = new Date("2026-11-20T10:00:00.000Z");
const PAGING = { page: 2, limit: 10 };

// Runs the call and returns the SQL of the statement it sent last
async function sqlOf(call) {
  capture.reset();
  await call();
  return capture.last().sql;
}

describe("every repository query can be built", () => {
  const calls = {
    "subscription.findActivePackageByCode": () => subscriptionRepository.findActivePackageByCode(db, "free"),
    "subscription.findPackageByCode": () => subscriptionRepository.findPackageByCode(db, "standard"),
    "subscription.insertSubscription": () => subscriptionRepository.insertSubscription(db, { user_id: "u" }),
    "subscription.findActiveSubscriptionsForUpdate": () => subscriptionRepository.findActiveSubscriptionsForUpdate(db, "u", NOW),
    "subscription.setActiveSubscriptionsExpiry": () => subscriptionRepository.setActiveSubscriptionsExpiry(db, "u", NOW, NOW),
    "subscription.findPropertySlotState": () => subscriptionRepository.findPropertySlotState(db, "p"),
    "subscription.countFreeSlotsUsed": () => subscriptionRepository.countFreeSlotsUsed(db, "u"),
    "subscription.countActiveListings": () => subscriptionRepository.countActiveListings(db, "u", NOW),
    "subscription.countPendingWithoutSlot": () => subscriptionRepository.countPendingWithoutSlot(db, "u"),
    "subscription.markPropertySlotted": () =>
      subscriptionRepository.markPropertySlotted(db, "p", { slotType: "free", subscriptionId: null, expiresAt: NOW, leadLimit: 2 }),
    "subscription.applySubscriptionToProperties": () =>
      subscriptionRepository.applySubscriptionToProperties(db, "u", { subscriptionId: "s", expiresAt: NOW, now: NOW }),
    "subscription.findLeadEntitlementForUpdate": () => subscriptionRepository.findLeadEntitlementForUpdate(db, "p"),
    "subscription.findPropertyLeadPosition": () => subscriptionRepository.findPropertyLeadPosition(db, "p", "l"),
    "order.insertOrder": () => orderRepository.insertOrder(db, { order_number: "O" }),
    "order.updateOrder": () => orderRepository.updateOrder(db, "o", { status: "paid" }),
    "order.findOrderByIdForUpdate": () => orderRepository.findOrderByIdForUpdate(db, "o"),
    "order.findOrderByRazorpayOrderIdForUpdate": () => orderRepository.findOrderByRazorpayOrderIdForUpdate(db, "r"),
    "order.findOrderByRazorpayOrderId": () => orderRepository.findOrderByRazorpayOrderId("r"),
    "order.findOrderForUser": () => orderRepository.findOrderForUser("u", "o"),
    "invoice.takeNextSequence": () => invoiceRepository.takeNextSequence(db, "2026-27", "invoice"),
    "invoice.insertInvoice": () => invoiceRepository.insertInvoice(db, { invoice_number: "I" }),
    "invoice.findInvoiceByOrder": () => invoiceRepository.findInvoiceByOrder(db, "o", "invoice"),
    "invoice.findInvoiceById": () => invoiceRepository.findInvoiceById("i"),
    "invoice.findInvoiceForUser": () => invoiceRepository.findInvoiceForUser("u", "i"),
    "invoice.findSettings": () => invoiceRepository.findSettings(db),
    "invoice.findBuyer": () => invoiceRepository.findBuyer(db, "u"),
    "expiry.findExpiredSubscriptionIds": () => expiryRepository.findExpiredSubscriptionIds(NOW, 100),
    "expiry.lockExpiredSubscription": () => expiryRepository.lockExpiredSubscription(db, "s", NOW),
    "expiry.markSubscriptionExpired": () => expiryRepository.markSubscriptionExpired(db, "s"),
    "expiry.findLivePropertiesOfSubscription": () => expiryRepository.findLivePropertiesOfSubscription(db, "s"),
    "expiry.findExpiredPropertyIds": () => expiryRepository.findExpiredPropertyIds(NOW, 100),
    "expiry.lockExpiredProperty": () => expiryRepository.lockExpiredProperty(db, "p", NOW),
    "expiry.findDueReminderIds": () => expiryRepository.findDueReminderIds(NOW, NOW, 100),
    "expiry.lockSubscriptionForReminder": () => expiryRepository.lockSubscriptionForReminder(db, "s"),
    "expiry.markRemindersSent": () => expiryRepository.markRemindersSent(db, "s", { sevenDay: true, oneDay: true }),
    "recovery.findRecoveryMinutes": () => recoveryRepository.findRecoveryMinutes(),
    "recovery.findRecoverableOrders": () => recoveryRepository.findRecoverableOrders({ olderThan: NOW, newerThan: NOW, limit: 50 }),
    "recovery.findAbandonedOrders": () => recoveryRepository.findAbandonedOrders(NOW, 50),
    "recovery.cancelOrderIfOpen": () => recoveryRepository.cancelOrderIfOpen("o", "reason"),
    "overview.hasAnySubscription": () => overviewRepository.hasAnySubscription("u"),
    "overview.findLatestOrder": () => overviewRepository.findLatestOrder("u"),
    "overview.findSubscriptionHistory": () => overviewRepository.findSubscriptionHistory("u", PAGING),
    "overview.countSubscriptionHistory": () => overviewRepository.countSubscriptionHistory("u"),
    "overview.findOrders": () => overviewRepository.findOrders("u", PAGING),
    "overview.countOrders": () => overviewRepository.countOrders("u"),
    "overview.findPropertyLeadUsage": () => overviewRepository.findPropertyLeadUsage("u", PAGING),
    "overview.countPropertyLeadUsage": () => overviewRepository.countPropertyLeadUsage("u"),
    "userSubscription.findActivePackages": () => userSubscriptionRepository.findActivePackages(),
    "userSubscription.findPurchasablePackage": () => userSubscriptionRepository.findPurchasablePackage(),
    "userSubscription.findCheckoutUser": () => userSubscriptionRepository.findCheckoutUser("u"),
    "userSubscription.insertOrder": () => userSubscriptionRepository.insertOrder({ order_number: "O" }),
    "userSubscription.updateOrder": () => userSubscriptionRepository.updateOrder("o", { status: "pending" }),
    "packages.findAll": () => packagesRepository.findAll(),
    "packages.findById": () => packagesRepository.findById("p"),
    "packages.findByIdForUpdate": () => packagesRepository.findByIdForUpdate(db, "p"),
    "packages.updateById": () => packagesRepository.updateById(db, "p", { name: "N" }),
    "packages.insertAuditLog": () => packagesRepository.insertAuditLog(db, { packageId: "p", adminId: "a", changes: {} }),
    "packages.findAuditLogs": () => packagesRepository.findAuditLogs("p", PAGING),
    "packages.countAuditLogs": () => packagesRepository.countAuditLogs("p"),
    "settings.findSettings": () => settingsRepository.findSettings(),
    "settings.saveSettings": () => settingsRepository.saveSettings({ gstin: "G" }),
    "actions.insertAction": () => actionsRepository.insertAction(db, { adminId: "a", userId: "u", type: "refund", reason: "r" }),
    "actions.findActions": () => actionsRepository.findActions("u", PAGING),
    "actions.countActions": () => actionsRepository.countActions("u"),
    "actions.findUser": () => actionsRepository.findUser(db, "u"),
    "actions.findOrder": () => actionsRepository.findOrder("o"),
    "actions.findSubscription": () => actionsRepository.findSubscription("s"),
    "actions.lockUserProperties": () => actionsRepository.lockUserProperties(db, "u"),
    "actions.findSubscriptionForUpdate": () => actionsRepository.findSubscriptionForUpdate(db, "s"),
    "actions.findSubscriptionByOrderForUpdate": () => actionsRepository.findSubscriptionByOrderForUpdate(db, "o"),
    "actions.extendListingsExpiry": () => actionsRepository.extendListingsExpiry(db, "u", NOW, NOW),
    "actions.countCoveredListings": () => actionsRepository.countCoveredListings(db, "s"),
    "actions.markSubscriptionRefunded": () => actionsRepository.markSubscriptionRefunded(db, "s"),
    "webhook.insertEventIfAbsent": () => webhookRepository.insertEventIfAbsent({ eventId: "e", type: "t", payload: {} }),
    "webhook.findEvent": () => webhookRepository.findEvent("e"),
    "webhook.markProcessed": () => webhookRepository.markProcessed("e"),
    "users.findUsers": () => usersRepository.findUsers({ ...PAGING, search: "a", package: "free", status: "active" }),
    "users.countUsers": () => usersRepository.countUsers({ ...PAGING }),
    "users.findUser": () => usersRepository.findUser("u"),
    "transactions.findTransactions": () => transactionsRepository.findTransactions({ ...PAGING, search: "a", status: "paid" }),
    "transactions.countTransactions": () => transactionsRepository.countTransactions({ status: "paid" }),
    "transactions.findTransactionsForExport": () => transactionsRepository.findTransactionsForExport({ from: NOW, to: NOW }, 10000),
    "reports.findPaidTotals": () => reportsRepository.findPaidTotals({ from: NOW, to: NOW }),
    "reports.findRefundedTotals": () => reportsRepository.findRefundedTotals({}),
    "reports.countOrdersByStatus": () => reportsRepository.countOrdersByStatus("failed", {}),
    "reports.countActiveStandardUsers": () => reportsRepository.countActiveStandardUsers(NOW),
    "reports.countFreeLimitReachedUsers": () => reportsRepository.countFreeLimitReachedUsers(2),
    "reports.findFreeListingLimit": () => reportsRepository.findFreeListingLimit(),
  };

  it.each(Object.entries(calls))("%s", async (_name, call) => {
    capture.reset();

    await expect(call()).resolves.not.toThrow();
    expect(capture.queries.length).toBeGreaterThan(0);
  });
});

describe("the delicate queries", () => {
  it("takes the next invoice number with one upsert that keeps the row locked for the transaction", async () => {
    const sql = await sqlOf(() => invoiceRepository.takeNextSequence(db, "2026-27", "invoice"));

    expect(sql).toContain('insert into "invoice_sequences" ("financial_year", "last_value", "type")');
    expect(sql).toContain('on conflict ("financial_year", "type") do update set "last_value" = invoice_sequences.last_value + 1');
    expect(sql).toContain('returning "last_value"');
  });

  it("locks only the unexpired active subscriptions of the user, newest first", async () => {
    const sql = await sqlOf(() => subscriptionRepository.findActiveSubscriptionsForUpdate(db, "u", NOW));

    expect(sql).toContain('from "subscriptions"');
    expect(sql).toContain('"expires_at" > $');
    expect(sql).toContain('order by "created_at" desc');
    expect(sql).toContain("for update");
  });

  it("counts a pending listing as holding a slot and a published one only while it is live", async () => {
    const sql = await sqlOf(() => subscriptionRepository.countActiveListings(db, "u", NOW));

    expect(sql).toContain('"status" = $');
    expect(sql).toContain('"slot_type" is not null');
    expect(sql).toContain('"expires_at" is null or "expires_at" > $');
  });

  it("upgrades only slotted, live listings to unlimited leads and the shared expiry", async () => {
    const sql = await sqlOf(() =>
      subscriptionRepository.applySubscriptionToProperties(db, "u", { subscriptionId: "s", expiresAt: NOW, now: NOW }),
    );

    expect(sql).toContain('"slot_type" is not null');
    expect(sql).toContain('"status" in ($');
    expect(sql).toContain('"lead_limit" = $');
  });

  it("locks only the property row of a joined lookup and skips rows another run holds", async () => {
    const sql = await sqlOf(() => expiryRepository.lockExpiredProperty(db, "p", NOW));

    expect(sql).toContain('left join "subscriptions" as "s"');
    expect(sql).toContain('for update of "p" skip locked');
  });

  it("skips subscriptions another run is already expiring", async () => {
    expect(await sqlOf(() => expiryRepository.lockExpiredSubscription(db, "s", NOW))).toContain("for update skip locked");
    expect(await sqlOf(() => expiryRepository.lockSubscriptionForReminder(db, "s"))).toContain("for update skip locked");
  });

  it("locks the property row without blocking the lead rows that reference it", async () => {
    const sql = await sqlOf(() => subscriptionRepository.findLeadEntitlementForUpdate(db, "p"));

    expect(sql).toContain("for no key update");
  });

  it("flags a held lead against the property lead limit", async () => {
    const sql = await sqlOf(() => leadsRepository.findLeads({ page: 1, limit: 10 }));

    expect(sql).toContain("p.lead_limit is not null");
    expect(sql).toContain("> p.lead_limit");
  });

  it("cancels an order only while it is still open", async () => {
    const sql = await sqlOf(() => recoveryRepository.cancelOrderIfOpen("o", "reason"));

    expect(sql).toContain('"status" in ($');
    expect(capture.last().bindings).toEqual(expect.arrayContaining(["created", "pending", "cancelled"]));
  });

  it("stores a webhook event once", async () => {
    const sql = await sqlOf(() => webhookRepository.insertEventIfAbsent({ eventId: "e", type: "t", payload: {} }));

    expect(sql).toContain('on conflict ("event_id") do nothing');
  });

  it("saves the single settings row as an upsert", async () => {
    const sql = await sqlOf(() => settingsRepository.saveSettings({ gstin: "G" }));

    expect(sql).toContain('on conflict ("id") do update set');
  });

  it("moves only the live, slotted listings of the user to the extended expiry", async () => {
    const sql = await sqlOf(() => actionsRepository.extendListingsExpiry(db, "u", NOW, NOW));

    expect(sql).toContain('"user_id" = $');
    expect(sql).toContain('"slot_type" is not null');
    expect(sql).toContain('"expires_at" > $');
  });
});
