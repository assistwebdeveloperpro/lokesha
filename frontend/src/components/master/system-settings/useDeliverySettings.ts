"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  fetchDeliverySettings,
  updateDeliverySettings,
  type DeliverySettings,
  type UpdateDeliverySettingsInput,
} from "@/services/master/adminMessageTemplates.service";
import { clearAdminSession, getAdminToken } from "@/services/adminSession";
import { ApiError } from "@/services/apiClient";

const LOGIN_PATH = "/backend/login";
const LOAD_ERROR = "We could not load the delivery settings. Please try again.";
const SAVE_ERROR = "We could not save the delivery settings. Please try again.";

export type ToggleChannelResult = { ok: true; message: string } | { ok: false; message: string };

export function useDeliverySettings() {
  const router = useRouter();
  const [settings, setSettings] = useState<DeliverySettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  const expireSession = useCallback(() => {
    clearAdminSession();
    router.push(LOGIN_PATH);
  }, [router]);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      router.push(LOGIN_PATH);
      return;
    }

    let cancelled = false;
    fetchDeliverySettings(token)
      .then((response) => {
        if (cancelled) return;
        setSettings(response);
        setError("");
      })
      .catch((failure: unknown) => {
        if (cancelled) return;
        if (failure instanceof ApiError && failure.status === 401) {
          expireSession();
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
  }, [reloadToken, expireSession, router]);

  const reload = () => {
    setIsLoading(true);
    setReloadToken((current) => current + 1);
  };

  // Optimistic update, the previous value is restored when the request fails
  const update = async (input: UpdateDeliverySettingsInput): Promise<ToggleChannelResult> => {
    const token = getAdminToken();
    if (!token || !settings) {
      router.push(LOGIN_PATH);
      return { ok: false, message: SAVE_ERROR };
    }

    const previous = settings;
    setSettings({ ...settings, ...input });
    setIsSaving(true);

    try {
      const { message, settings: saved } = await updateDeliverySettings(input, token);
      setSettings(saved);
      return { ok: true, message };
    } catch (failure: unknown) {
      setSettings(previous);
      if (failure instanceof ApiError && failure.status === 401) {
        expireSession();
        return { ok: false, message: failure.message };
      }
      return { ok: false, message: failure instanceof ApiError ? failure.message : SAVE_ERROR };
    } finally {
      setIsSaving(false);
    }
  };

  return { settings, isLoading, isSaving, error, reload, update };
}
