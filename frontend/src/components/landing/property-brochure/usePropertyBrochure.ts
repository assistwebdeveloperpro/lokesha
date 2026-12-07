"use client";

import { useCallback, useState } from "react";
import { useToast } from "@/components/shared/ui/ToastProvider";
import { ApiError } from "@/services/apiClient";
import { downloadPropertyBrochure } from "@/services/shared/propertyBrochure.service";
import { clearSession, getToken } from "@/services/session";
import { saveBrochureFile } from "./saveBrochureFile";

const DOWNLOAD_SUCCESS_MESSAGE = "Your brochure is downloading.";
const DOWNLOAD_FAILED_MESSAGE = "Unable to download the brochure. Please try again.";

export function usePropertyBrochure(propertyId: string) {
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const openLoginModal = useCallback(() => setIsLoginModalOpen(true), []);
  const closeLoginModal = useCallback(() => setIsLoginModalOpen(false), []);

  const download = useCallback(
    async (token: string) => {
      setIsLoading(true);
      try {
        const { blob, fileName } = await downloadPropertyBrochure(propertyId, token);
        saveBrochureFile(blob, fileName);
        showToast(DOWNLOAD_SUCCESS_MESSAGE);
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          clearSession();
          openLoginModal();
          return;
        }
        showToast(error instanceof ApiError ? error.message : DOWNLOAD_FAILED_MESSAGE, "error");
      } finally {
        setIsLoading(false);
      }
    },
    [openLoginModal, propertyId, showToast],
  );

  const start = useCallback(async () => {
    if (isLoading) return;

    const token = getToken();
    if (!token) {
      openLoginModal();
      return;
    }

    await download(token);
  }, [download, isLoading, openLoginModal]);

  const handleVerified = useCallback(
    (token: string) => {
      closeLoginModal();
      void download(token);
    },
    [closeLoginModal, download],
  );

  return { start, isLoading, isLoginModalOpen, closeLoginModal, handleVerified };
}
