"use client";

import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/shared/ui/ToastProvider";
import type { LimelightEntry, LimelightPropertyCategory } from "@/services/master/adminLimelightProjects.service";
import { ApiError } from "@/services/apiClient";
import { moveItem } from "./limelightShared";
import type { ProjectSelectionConfig } from "./projectSelectionConfig";
import { useAdminRequest } from "./useAdminRequest";

const SAVE_ERROR = "We could not save the order. Please try again.";

const errorMessage = (failure: unknown, fallback: string) =>
  failure instanceof ApiError ? failure.message : fallback;

const toIds = (entries: LimelightEntry[]) => entries.map((entry) => entry.projectId);

export function useLimelightEntries(
  config: ProjectSelectionConfig,
  refreshKey: number,
  onRemoved: () => void,
  category?: LimelightPropertyCategory
) {
  const { name, api } = config;
  const itemName = config.itemName ?? "project";
  const { showToast } = useToast();
  const runRequest = useAdminRequest();
  const [saved, setSaved] = useState<LimelightEntry[]>([]);
  const [entries, setEntries] = useState<LimelightEntry[]>([]);
  const [reloadToken, setReloadToken] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    runRequest((token) => api.fetchEntries(token, category))
      .then((response) => {
        if (cancelled || !response) return;
        setSaved(response.items);
        setEntries(response.items);
        setError("");
      })
      .catch(() => {
        if (!cancelled) setError(`We could not load the ${name} ${itemName}s. Please try again.`);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [api, name, itemName, category, reloadToken, refreshKey, runRequest]);

  const reload = useCallback(() => setReloadToken((current) => current + 1), []);

  const move = (from: number, to: number) => setEntries((current) => moveItem(current, from, to));

  const isOrderChanged = toIds(entries).join() !== toIds(saved).join();

  const saveOrder = async () => {
    if (isSaving || !isOrderChanged) return;

    setIsSaving(true);
    try {
      const done = await runRequest((token) => api.saveOrder(toIds(entries), token));
      if (done === undefined) return;

      setSaved(entries);
      showToast(`${name} order saved`);
    } catch (failure: unknown) {
      showToast(errorMessage(failure, SAVE_ERROR), "error");
      if (failure instanceof ApiError && failure.status === 409) reload();
    } finally {
      setIsSaving(false);
    }
  };

  const removeProject = async (projectId: string) => {
    if (isRemoving) return false;

    setIsRemoving(true);
    try {
      const done = await runRequest((token) => api.removeProject(projectId, token));
      if (done === undefined) return false;

      const withoutProject = (items: LimelightEntry[]) => items.filter((item) => item.projectId !== projectId);
      setSaved(withoutProject);
      setEntries(withoutProject);
      showToast(`${itemName.charAt(0).toUpperCase()}${itemName.slice(1)} removed from ${name}`);
      onRemoved();
      return true;
    } catch (failure: unknown) {
      showToast(errorMessage(failure, `We could not remove the ${itemName}. Please try again.`), "error");
      return false;
    } finally {
      setIsRemoving(false);
    }
  };

  return { entries, isLoading, error, isSaving, isRemoving, isOrderChanged, move, saveOrder, removeProject, reload };
}
