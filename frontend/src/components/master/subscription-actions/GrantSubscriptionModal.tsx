"use client";

import { useState } from "react";
import FloatingInput from "@/components/shared/FloatingInput";
import { grantSubscription } from "@/services/master/adminSubscription.service";
import { ActionModal, ReasonField } from "./ActionModal";
import { toWholeNumber, validateGrant, type ActionErrors } from "./subscriptionActionsShared";
import { useAdminActionRunner } from "./useAdminActionRunner";

type GrantSubscriptionModalProps = {
  user: { id: string; name: string };
  onClose: () => void;
  onDone: (message: string) => void;
};

export default function GrantSubscriptionModal({ user, onClose, onDone }: GrantSubscriptionModalProps) {
  const { run, isRunning, error, fieldErrors, clearError } = useAdminActionRunner();
  const [form, setForm] = useState({ additionalListings: "1", durationMonths: "1", reason: "" });
  const [errors, setErrors] = useState<ActionErrors>({});

  const change = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    clearError();
  };

  const handleConfirm = async () => {
    const found = validateGrant(form);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    const result = await run((token) =>
      grantSubscription(
        {
          userId: user.id,
          additionalListings: toWholeNumber(form.additionalListings),
          durationMonths: toWholeNumber(form.durationMonths),
          reason: form.reason.trim(),
        },
        token,
      ),
    );
    if (result) {
      const { additionalListings } = result;
      onDone(`${additionalListings} ${additionalListings === 1 ? "listing was" : "listings were"} added to ${user.name}.`);
    }
  };

  const shown = { ...errors, ...fieldErrors };

  return (
    <ActionModal
      title="Grant listings"
      description={`Add extra listings for ${user.name} without a payment. They work like a purchase and end on the date below.`}
      confirmLabel="Grant listings"
      runningLabel="Granting..."
      isRunning={isRunning}
      error={error}
      onClose={onClose}
      onConfirm={handleConfirm}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FloatingInput
          id="grant-listings"
          label="Additional listings"
          type="number"
          inputMode="numeric"
          value={form.additionalListings}
          onChange={(value) => change("additionalListings", value)}
          error={shown.additionalListings}
        />
        <FloatingInput
          id="grant-months"
          label="Valid for (months)"
          type="number"
          inputMode="numeric"
          value={form.durationMonths}
          onChange={(value) => change("durationMonths", value)}
          error={shown.durationMonths}
        />
      </div>
      <ReasonField id="grant-reason" value={form.reason} error={shown.reason} disabled={isRunning} onChange={(value) => change("reason", value)} />
    </ActionModal>
  );
}
