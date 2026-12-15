"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { clearAdminSession, getAdminToken } from "@/services/adminSession";
import { ApiError } from "@/services/apiClient";
import {
  fetchAdminPropertyRequirements,
  type AdminPropertyRequirement,
  type AdminPropertyRequirementsQuery,
} from "@/services/master/adminPropertyRequirements.service";
import {
  DEFAULT_REQUIREMENT_FILTERS,
  PROPERTY_REQUIREMENTS_PAGE_SIZE,
  type PropertyRequirementFilters,
} from "./propertyRequirementsShared";

const LOGIN_PATH = "/backend/login";
const LOAD_ERROR = "We could not load the requirements. Please try again.";

const allToUndefined = (value: string) => (value === "all" || value === "" ? undefined : value);

function toQuery(filters: PropertyRequirementFilters, page: number): AdminPropertyRequirementsQuery {
  return {
    page,
    limit: PROPERTY_REQUIREMENTS_PAGE_SIZE,
    search: allToUndefined(filters.search),
    listingType: allToUndefined(filters.listingType),
    propertyType: allToUndefined(filters.propertyType),
    subType: allToUndefined(filters.subType),
    constructionStatus: allToUndefined(filters.constructionStatus),
    city: allToUndefined(filters.city),
    locality: allToUndefined(filters.locality),
    dateFrom: allToUndefined(filters.dateFrom),
    dateTo: allToUndefined(filters.dateTo),
  };
}

export function usePropertyRequirements() {
  const router = useRouter();
  const [filters, setFilters] = useState<PropertyRequirementFilters>(DEFAULT_REQUIREMENT_FILTERS);
  const [page, setPage] = useState(1);
  const [reloadToken, setReloadToken] = useState(0);
  const [requirements, setRequirements] = useState<AdminPropertyRequirement[]>([]);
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
    fetchAdminPropertyRequirements(toQuery(filters, page), token)
      .then((response) => {
        if (cancelled) return;
        setRequirements(response.items);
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
  }, [filters, page, reloadToken, router]);

  const applyFilters = useCallback((next: PropertyRequirementFilters) => {
    setIsLoading(true);
    setPage(1);
    setFilters(next);
  }, []);

  const changePage = useCallback((next: number) => {
    setIsLoading(true);
    setPage(next);
  }, []);

  const reload = useCallback(() => {
    setIsLoading(true);
    setReloadToken((current) => current + 1);
  }, []);

  return { requirements, total, page, filters, isLoading, error, applyFilters, changePage, reload };
}
