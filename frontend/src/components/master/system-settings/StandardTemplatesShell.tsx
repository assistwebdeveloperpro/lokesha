"use client";

import { MessageSquareText } from "lucide-react";
import ChannelSwitches from "./ChannelSwitches";
import { ChannelSwitchesSkeleton } from "./StandardTemplatesSkeleton";
import TemplateTabs from "./TemplateTabs";
import { useDeliverySettings } from "./useDeliverySettings";

export default function StandardTemplatesShell({ children }: { children: React.ReactNode }) {
  const { settings, isLoading, isSaving, error, reload, update } = useDeliverySettings();

  return (
    <div className="w-full px-0 py-0 sm:px-6 lg:px-6">
      <header className="flex items-center gap-3">
        <span className="bg-linear-to-r-navy-blue flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-md">
          <MessageSquareText className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div>
          <h1 className="font-display text-lg font-bold text-slate-800 lg:text-xl">Standard templates</h1>
          <p className="text-xs text-slate-500 sm:text-sm">Templates for sending messages through Emails and Whatsapp and SMS</p>
        </div>
      </header>

      <section className="mt-6" aria-label="Delivery channels" aria-live="polite">
        {isLoading ? (
          <ChannelSwitchesSkeleton />
        ) : error || !settings ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-sm font-medium text-red-700" role="alert">
              {error}
            </p>
            <button type="button" onClick={reload} className="min-h-9 cursor-pointer rounded-lg bg-white px-4 text-sm font-semibold text-red-700 ring-1 ring-red-200">
              Try again
            </button>
          </div>
        ) : (
          <ChannelSwitches
            settings={settings}
            isSaving={isSaving}
            onToggle={(channel, enabled) => update({ [channel]: enabled })}
          />
        )}
      </section>

      <div className="mt-6 space-y-4">
        <TemplateTabs />
        {children}
      </div>
    </div>
  );
}
