"use client";

import type { MouseEvent, ReactNode } from "react";
import { scrollToElement } from "./scroll-to-element";

type AdviceScrollLinkProps = {
  targetId: string;
  className?: string;
  children: ReactNode;
  updateHash?: boolean;
};

export function AdviceScrollLink({
  targetId,
  className,
  children,
  updateHash = true,
}: AdviceScrollLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (updateHash) window.history.pushState(null, "", `#${targetId}`);
    scrollToElement(targetId);
  };

  return (
    <a href={`#${targetId}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
