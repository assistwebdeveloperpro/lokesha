import { PropertyContactButton } from "@/components/landing/property-contact/PropertyContactButton";
import type { PublicSearchPostedBy } from "@/components/landing/property-search/property-list/publicSearchListing.types";

type PropertyDetailsMobileStickyBarProps = {
  postedBy: PublicSearchPostedBy;
  propertyId: string;
};

export function PropertyDetailsMobileStickyBar({
  postedBy,
  propertyId,
}: PropertyDetailsMobileStickyBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 flex justify-center bg-white px-3 py-2.5 shadow-[0_-2px_8px_rgba(15,23,42,0.08)] sm:hidden">
      <PropertyContactButton
        propertyId={propertyId}
        postedBy={postedBy}
        className="cursor-pointer rounded-xl bg-navy-blue px-5 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition hover:opacity-95"
      />
    </div>
  );
}
