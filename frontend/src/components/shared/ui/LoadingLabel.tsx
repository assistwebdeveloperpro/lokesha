import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";

type LoadingLabelProps = {
  isLoading: boolean;
  loadingText: string;
  loadingClassName?: string;
  children: ReactNode;
};

export default function LoadingLabel({
  isLoading,
  loadingText,
  loadingClassName = "",
  children,
}: LoadingLabelProps) {
  if (!isLoading) {
    return <>{children}</>;
  }

  return (
    <span className={`inline-flex items-center justify-center gap-2 ${loadingClassName}`}>
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
      {loadingText}
    </span>
  );
}
