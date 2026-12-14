"use client";

import { Building2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { getAssetUrl } from "@/services/apiClient";

export default function PropertyThumbnail({ imageUrl }: { imageUrl: string | null }) {
  const [hasError, setHasError] = useState(false);

  return (
    <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-indigo-50 to-sky-100 text-indigo-600 ring-1 ring-indigo-100">
      {imageUrl && !hasError ? (
        <Image
          src={getAssetUrl(imageUrl)}
          alt=""
          fill
          sizes="56px"
          className="h-full w-full object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <Building2 className="h-6 w-6" aria-hidden />
      )}
    </span>
  );
}
