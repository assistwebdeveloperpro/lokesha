"use client";

import { MessageSquareText } from "lucide-react";
import { useState } from "react";
import ConfirmDeleteModal from "@/components/shared/ui/ConfirmDeleteModal";
import ListPagination from "@/components/shared/ui/ListPagination";
import { useToast } from "@/components/shared/ui/ToastProvider";
import type { AdminContactEnquiry } from "@/services/master/adminContactEnquiries.service";
import ContactEnquiriesEmptyState from "./ContactEnquiriesEmptyState";
import ContactEnquiriesFilterBar from "./ContactEnquiriesFilterBar";
import ContactEnquiriesTable from "./ContactEnquiriesTable";
import ContactEnquiriesTableSkeleton from "./ContactEnquiriesTableSkeleton";
import { CONTACT_ENQUIRIES_PAGE_SIZE, DEFAULT_CONTACT_ENQUIRY_FILTERS } from "./contactEnquiriesShared";
import { useContactEnquiries } from "./useContactEnquiries";

type ContactEnquiriesContentProps = {
  highlightEnquiryId?: string | null;
};

export default function ContactEnquiriesContent({ highlightEnquiryId = null }: ContactEnquiriesContentProps) {
  const { showToast } = useToast();
  const [enquiryToDelete, setEnquiryToDelete] = useState<AdminContactEnquiry | null>(null);
  const {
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
  } = useContactEnquiries(highlightEnquiryId);

  const handleConfirmDelete = async () => {
    if (!enquiryToDelete) return;

    const failure = await deleteEnquiry(enquiryToDelete.id);
    setEnquiryToDelete(null);
    if (failure) showToast(failure, "error");
    else showToast("Enquiry deleted successfully.");
  };
  const isFiltered = Object.keys(DEFAULT_CONTACT_ENQUIRY_FILTERS).some(
    (key) => filters[key as keyof typeof filters] !== DEFAULT_CONTACT_ENQUIRY_FILTERS[key as keyof typeof filters],
  );

  return (
    <div className="w-full px-0 py-0 sm:px-6 lg:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="bg-linear-to-r-navy-blue flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-md">
            <MessageSquareText className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div>
            <h1 className="font-display text-lg font-bold text-slate-800 sm:text-xl">Contact Page Enquiries</h1>
            <p className="text-xs text-slate-500 sm:text-sm">Messages sent by visitors from the contact us page</p>
          </div>
        </div>
        {!isLoading && !error ? (
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold sm:px-3.5 sm:py-1.5 sm:text-sm text-sky-700 ring-1 ring-sky-200">
            {total} {total === 1 ? "enquiry" : "enquiries"}
          </span>
        ) : null}
      </header>

      <ContactEnquiriesFilterBar applied={filters} onApply={applyFilters} />

      <section className="mt-6" aria-live="polite">
        {isLoading ? (
          <ContactEnquiriesTableSkeleton />
        ) : error ? (
          <div className="flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-6 py-14 text-center shadow-sm">
            <p className="text-sm font-medium text-red-600" role="alert">
              {error}
            </p>
            <button
              type="button"
              onClick={reload}
              className="bg-linear-to-r-navy-blue mt-5 min-h-10 cursor-pointer rounded-xl px-6 text-sm font-semibold text-white shadow-md"
            >
              Try again
            </button>
          </div>
        ) : enquiries.length === 0 ? (
          <ContactEnquiriesEmptyState isFiltered={isFiltered} />
        ) : (
          <>
            <ContactEnquiriesTable
              enquiries={enquiries}
              highlightEnquiryId={highlightEnquiryId}
              onDelete={setEnquiryToDelete}
            />
            <ListPagination
              page={page}
              pageSize={CONTACT_ENQUIRIES_PAGE_SIZE}
              total={total}
              onPageChange={changePage}
            />
          </>
        )}
      </section>

      {enquiryToDelete ? (
        <ConfirmDeleteModal
          title="Delete this enquiry?"
          isDeleting={isDeleting}
          onCancel={() => setEnquiryToDelete(null)}
          onConfirm={handleConfirmDelete}
        >
          The enquiry from {enquiryToDelete.fullName} will be removed from this list.
        </ConfirmDeleteModal>
      ) : null}
    </div>
  );
}
