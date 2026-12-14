"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { clearAdminSession, getAdminToken } from "@/services/adminSession";
import { ApiError } from "@/services/apiClient";
import {
  deleteAdminContactEnquiry,
  fetchAdminContactEnquiries,
  type AdminContactEnquiriesQuery,
  type AdminContactEnquiry,
} from "@/services/master/adminContactEnquiries.service";
import {
  CONTACT_ENQUIRIES_PAGE_SIZE,
  DEFAULT_CONTACT_ENQUIRY_FILTERS,
  type ContactEnquiryFilters,
} from "./contactEnquiriesShared";

const LOGIN_PATH = "/backend/login";
const LOAD_ERROR = "We could not load the enquiries. Please try again.";
const DELETE_ERROR = "We could not delete the enquiry. Please try again.";

const emptyToUndefined = (value: string) => (value === "" ? undefined : value);

function toQuery(filters: ContactEnquiryFilters, page: number): AdminContactEnquiriesQuery {
  return {
    page,
    limit: CONTACT_ENQUIRIES_PAGE_SIZE,
    search: emptyToUndefined(filters.search),
    city: emptyToUndefined(filters.city),
    dateFrom: emptyToUndefined(filters.dateFrom),
    dateTo: emptyToUndefined(filters.dateTo),
  };
}

export function useContactEnquiries(focusEnquiryId: string | null = null) {
  const router = useRouter();
  const [filters, setFilters] = useState<ContactEnquiryFilters>(DEFAULT_CONTACT_ENQUIRY_FILTERS);
  const [page, setPage] = useState(1);
  const [reloadToken, setReloadToken] = useState(0);
  const [enquiries, setEnquiries] = useState<AdminContactEnquiry[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  // The enquiry is only sent on the first load, so later paging and filtering stay under the admin's control
  const pendingEnquiryRef = useRef(focusEnquiryId);
  const skipNextFetchRef = useRef(false);

  const expireSession = useCallback(() => {
    clearAdminSession();
    router.push(LOGIN_PATH);
  }, [router]);

  useEffect(() => {
    // The page just adopted from the server already holds the loaded enquiries
    if (skipNextFetchRef.current) {
      skipNextFetchRef.current = false;
      return;
    }

    const token = getAdminToken();
    if (!token) {
      router.push(LOGIN_PATH);
      return;
    }

    let cancelled = false;
    fetchAdminContactEnquiries(
      { ...toQuery(filters, page), enquiryId: pendingEnquiryRef.current ?? undefined },
      token,
    )
      .then((response) => {
        if (cancelled) return;
        if (pendingEnquiryRef.current) {
          pendingEnquiryRef.current = null;
          if (response.page !== page) {
            skipNextFetchRef.current = true;
            setPage(response.page);
          }
        }
        setEnquiries(response.items);
        setTotal(response.total);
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
  }, [filters, page, reloadToken, expireSession, router]);

  const applyFilters = useCallback((next: ContactEnquiryFilters) => {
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

  // Resolves with an error message, or null when the enquiry was deleted
  const deleteEnquiry = async (id: string): Promise<string | null> => {
    const token = getAdminToken();
    if (!token) {
      router.push(LOGIN_PATH);
      return null;
    }

    setIsDeleting(true);
    try {
      await deleteAdminContactEnquiry(id, token);
      // Deleting the last row of a later page steps back so the admin never lands on an empty page
      if (enquiries.length === 1 && page > 1) changePage(page - 1);
      else reload();
      return null;
    } catch (failure: unknown) {
      if (failure instanceof ApiError && failure.status === 401) {
        expireSession();
        return null;
      }
      return failure instanceof ApiError ? failure.message : DELETE_ERROR;
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    enquiries,
    total,
    page,
    filters,
    isLoading,
    error,
    isDeleting,
    applyFilters,
    changePage,
    reload,
    deleteEnquiry,
  };
}
