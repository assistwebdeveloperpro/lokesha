"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { clearAdminSession, getAdminToken } from "@/services/adminSession";
import { ApiError } from "@/services/apiClient";
import {
  fetchAdminBrochureDownloads,
  type AdminBrochureDownload,
} from "@/services/master/adminBrochureDownloads.service";
import { BROCHURE_DOWNLOADS_PAGE_SIZE } from "./brochureDownloadsShared";

const LOGIN_PATH = "/backend/login";
const LOAD_ERROR = "We could not load the brochure downloads. Please try again.";

export function useBrochureDownloads() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [reloadToken, setReloadToken] = useState(0);
  const [downloads, setDownloads] = useState<AdminBrochureDownload[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      router.push(LOGIN_PATH);
      return;
    }

    let cancelled = false;
    fetchAdminBrochureDownloads({ page, limit: BROCHURE_DOWNLOADS_PAGE_SIZE }, token)
      .then((response) => {
        if (cancelled) return;
        setDownloads(response.items);
        setTotal(response.total);
        setError("");
      })
      .catch((failure: unknown) => {
        if (cancelled) return;
        if (failure instanceof ApiError && failure.status === 401) {
          clearAdminSession();
          router.push(LOGIN_PATH);
          return;
        }
        setError(LOAD_ERROR);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, reloadToken, router]);

  const changePage = useCallback((next: number) => {
    setIsLoading(true);
    setPage(next);
  }, []);

  const reload = useCallback(() => {
    setIsLoading(true);
    setReloadToken((current) => current + 1);
  }, []);

  return { downloads, total, page, isLoading, error, changePage, reload };
}
