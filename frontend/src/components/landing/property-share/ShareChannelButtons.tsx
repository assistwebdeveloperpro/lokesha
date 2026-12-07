"use client";

import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/shared/ui/WhatsAppIcon";
import type { ShareChannel } from "@/lib/property-share/propertyShare";

type ShareChannelButtonsProps = {
  onShare: (channel: ShareChannel) => void;
};

const iconProps = { viewBox: "0 0 24 24", className: "h-5 w-5 fill-current", "aria-hidden": true };

function FacebookIcon() {
  return (
    <svg {...iconProps}>
      <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.95.4-1.7 1.75-1.7H17V3.7A21 21 0 0 0 14.6 3.6c-2.5 0-4.1 1.5-4.1 4.2v2.7H7.7v3.3h2.8V22h3Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg {...iconProps}>
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.16h1.7L7.4 4.75H5.57l11.1 14.41Z" />
    </svg>
  );
}

const CHANNELS: { channel: ShareChannel; label: string; className: string; icon: ReactNode }[] = [
  { channel: "whatsapp", label: "WhatsApp", className: "bg-[#25D366]", icon: <WhatsAppIcon /> },
  { channel: "facebook", label: "Facebook", className: "bg-[#1877F2]", icon: <FacebookIcon /> },
  {
    channel: "twitter",
    label: "Twitter",
    className: "bg-black",
    icon: <TwitterIcon />,
  },
  { channel: "gmail", label: "Gmail", className: "bg-red-100", icon: <Mail className="h-5 w-5 text-red-600" aria-hidden /> },
];

export function ShareChannelButtons({ onShare }: ShareChannelButtonsProps) {
  return (
    <ul className="grid grid-cols-4 gap-2">
      {CHANNELS.map(({ channel, label, className, icon }) => (
        <li key={channel} className="flex justify-center">
          <button
            type="button"
            onClick={() => onShare(channel)}
            className="group flex cursor-pointer flex-col items-center gap-2 rounded-xl p-1.5 text-xs font-medium text-slate-600 transition hover:text-slate-900 sm:text-sm"
          >
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full text-white shadow-sm transition group-hover:scale-105 sm:h-12 sm:w-12 ${className}`}
            >
              {icon}
            </span>
            {label}
          </button>
        </li>
      ))}
    </ul>
  );
}
