import { Clock } from "lucide-react";

type TemplatesComingSoonProps = {
  channelLabel: string;
};

export default function TemplatesComingSoon({ channelLabel }: TemplatesComingSoonProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-6 py-14 text-center shadow-sm">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <Clock className="h-5 w-5" aria-hidden />
      </span>
      <p className="mt-4 text-sm font-semibold text-slate-800">{channelLabel} templates are coming soon</p>
      <p className="mt-1 text-sm text-slate-500">You will be able to create and edit them here once this channel is available.</p>
    </div>
  );
}
