"use client";

import { Building2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { getAssetUrl } from "@/services/apiClient";

type ShareThumbnailProps = {
  imageUrl: string | null;
  alt: string;
  className?: string;
};

export function ShareThumbnail({ imageUrl, alt, className = "h-16 w-16" }: ShareThumbnailProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-linear-to-br from-indigo-50 to-sky-100 text-indigo-600 ${className}`}
    >
      {imageUrl && !hasError ? (
        <Image
          src={getAssetUrl(imageUrl)}
          alt={alt}
          fill
          sizes="64px"
          draggable={false}
          className="object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <Building2 className="h-6 w-6" aria-hidden />
      )}
    </span>
  );
}
