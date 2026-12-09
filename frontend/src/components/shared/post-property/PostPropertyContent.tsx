"use client";

import { useEffect, useRef } from "react";
import { Building2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { BackToReviewListLink } from "@/components/master/review-properties/BackToReviewListNav";
import ListingsNote from "./components/ListingsNote";
import EditPropertyStatus from "./components/EditPropertyStatus";
import NoListingsModal from "./components/NoListingsModal";
import FormStepper from "./components/FormStepper";
import { getProgressForStep } from "./config/postPropertyForm.shared";
import ProgressBar from "./components/ProgressBar";
import BasicDetailsStep from "./step-1-basic-information/BasicDetailsStep";
import PostingAsSection from "./components/PostingAsSection";
import PropertyDetailsStep from "./step-2-property-details/PropertyDetailsStep";
import AmenitiesStep from "./step-3-amenities/AmenitiesStep";
import PhotosVideosStep from "./step-4-media-upload/PhotosVideosStep";
import PricingOthersStep from "./step-5-pricing-and-additional-details/PricingOthersStep";
import SavedDraftsBanner from "./components/SavedDraftsBanner";
import { PostPropertyReadOnlyProvider } from "./config/postPropertyReadOnly";
import { usePostPropertyForm } from "./hooks/usePostPropertyForm";
import { useSavedDrafts } from "./hooks/useSavedDrafts";

export default function PostPropertyContent() {
  const searchParams = useSearchParams();
  const form = usePostPropertyForm();
  const { currentStep, isEditMode, isViewMode, editStatus, staff, serverDraft, returnPath, listingPrompt, isAdmin } = form;
  const showListingsNote = !isViewMode && !isAdmin && !staff.isStaff;
  const canResumeDraft = currentStep === 1 && !isEditMode && !isViewMode && !serverDraft.draftId;
  const savedDrafts = useSavedDrafts(canResumeDraft);
  const showPostingAs = staff.isStaff && !isEditMode && !isViewMode;
  const isFormVisible = !showPostingAs || staff.postingAs !== "";
  const hasViewId = Boolean(searchParams.get("view"));
  const formRef = useRef<HTMLDivElement>(null);
  const previousStepRef = useRef(currentStep);

  useEffect(() => {
    if (previousStepRef.current === currentStep) return;
    previousStepRef.current = currentStep;
    formRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }, [currentStep]);

  if (isViewMode && !hasViewId) {
    return (
      <EditPropertyStatus error="This property could not be found." />
    );
  }

  if (editStatus.isBlocking) {
    return <EditPropertyStatus error={editStatus.error} />;
  }

  return (
    <PostPropertyReadOnlyProvider readOnly={isViewMode}>
      <div
        ref={formRef}
        data-post-property-form
        className="mx-auto w-full max-w-360"
      >
        {isViewMode ? (
          <div className="mb-6">
            <BackToReviewListLink href={returnPath} />
          </div>
        ) : null}

        <header>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8 lg:gap-30">
            <div className="flex shrink-0 items-center gap-3">
              <span className="bg-linear-to-r-navy-blue flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-md sm:h-11 sm:w-11">
                <Building2 className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </span>
              <div>
                <h1 className="font-display text-lg font-bold text-navy-blue lg:text-xl">
                  {isViewMode ? "Review Property" : isEditMode ? "Edit Property Details" : "Add Property Details"}
                </h1>
                <p className="text-xs font-medium text-slate-600 sm:text-sm">
                  {isViewMode
                    ? "Read-only view of the listing submitted for review"
                    : isEditMode
                      ? "Update your listing"
                      : "Sell or rent your property"}
                </p>
              </div>
            </div>
            <ProgressBar percent={getProgressForStep(currentStep)} />
          </div>
          {showListingsNote ? <ListingsNote /> : null}
        </header>

        {!isViewMode ? (
          <SavedDraftsBanner
            drafts={savedDrafts.drafts}
            deletingId={savedDrafts.deletingId}
            onDelete={savedDrafts.remove}
          />
        ) : null}

        <section className="mt-6 sm:mt-10">
          <FormStepper currentStep={currentStep} />
        </section>

        {showPostingAs ? (
          <PostingAsSection value={staff.postingAs} onChange={staff.changePostingAs} />
        ) : null}

        {isFormVisible && currentStep === 1 ? <BasicDetailsStep form={form} /> : null}
        {isFormVisible && currentStep === 2 ? <PropertyDetailsStep form={form} /> : null}
        {isFormVisible && currentStep === 3 ? <AmenitiesStep form={form} /> : null}
        {isFormVisible && currentStep === 4 ? <PhotosVideosStep form={form} /> : null}
        {isFormVisible && currentStep === 5 ? <PricingOthersStep form={form} /> : null}

        {listingPrompt.isOpen ? <NoListingsModal onClose={listingPrompt.close} /> : null}
      </div>
    </PostPropertyReadOnlyProvider>
  );
}
