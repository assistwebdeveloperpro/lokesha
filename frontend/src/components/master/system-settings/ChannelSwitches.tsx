"use client";

import { Mail, MessageCircle, Smartphone } from "lucide-react";
import type { ComponentType } from "react";
import { useToast } from "@/components/shared/ui/ToastProvider";
import type { DeliverySettings, MessageChannel } from "@/services/master/adminMessageTemplates.service";
import ToggleSwitch from "./ToggleSwitch";
import type { ToggleChannelResult } from "./useDeliverySettings";

type ChannelSwitchesProps = {
  settings: DeliverySettings;
  isSaving: boolean;
  onToggle: (channel: "email" | "whatsapp", enabled: boolean) => Promise<ToggleChannelResult>;
};

type ChannelRow = {
  channel: MessageChannel;
  label: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  iconTone: string;
  readOnly?: boolean;
};

const CHANNEL_ROWS: ChannelRow[] = [
  { channel: "email", label: "Email", description: "Send messages on email", icon: Mail, iconTone: "bg-red-50 text-red-500" },
  {
    channel: "whatsapp",
    label: "WhatsApp",
    description: "Send messages on WhatsApp",
    icon: MessageCircle,
    iconTone: "bg-green-50 text-green-600",
  },
  { channel: "sms", label: "SMS", description: "Coming soon", icon: Smartphone, iconTone: "bg-blue-50 text-blue-500", readOnly: true },
];

const LAST_CHANNEL_HINT = "At least one channel must stay on";

export default function ChannelSwitches({ settings, isSaving, onToggle }: ChannelSwitchesProps) {
  const { showToast } = useToast();
  const enabledCount = CHANNEL_ROWS.filter(({ channel }) => settings[channel]).length;

  const handleChange = async (channel: "email" | "whatsapp", enabled: boolean) => {
    const result = await onToggle(channel, enabled);
    if (!result.ok) showToast(result.message, "error");
  };

  return (
    <div className="flex flex-wrap gap-3">
      {CHANNEL_ROWS.map(({ channel, label, description, icon: Icon, iconTone, readOnly }) => {
        const checked = settings[channel];
        const isLastEnabled = checked && enabledCount === 1;
        const isDisabled = Boolean(readOnly) || isSaving || isLastEnabled;

        return (
          <div
            key={channel}
            className="flex min-w-fit flex-1 basis-60 items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconTone} ${readOnly ? "opacity-60" : ""}`}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div className="whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <label htmlFor={`channel-${channel}`} className="block text-sm font-semibold text-slate-800">
                    {label}
                  </label>
                </div>
                <p className="text-xs text-slate-500">{description}</p>
              </div>
            </div>
            <div
              title={isLastEnabled && !readOnly ? LAST_CHANNEL_HINT : undefined}
              className={isDisabled ? "cursor-not-allowed [&_button]:pointer-events-none" : undefined}
            >
              <ToggleSwitch
                id={`channel-${channel}`}
                label={`${label} delivery`}
                checked={checked}
                disabled={isDisabled}
                onChange={(enabled) => {
                  if (channel !== "sms") void handleChange(channel, enabled);
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
