import { UserCog, Users } from "lucide-react";
import CustomDropdown from "@/components/shared/CustomDropdown";
import {
  isPostingAsId,
  STAFF_LISTING_TYPE_OPTIONS,
  type PostingAsId,
} from "../config/postingAs";
import {
  POST_PROPERTY_SECTION,
  POST_PROPERTY_SECTION_ACCENT,
  POST_PROPERTY_SECTION_DESC,
  POST_PROPERTY_SECTION_TITLE,
} from "../config/postPropertyForm.styles";

const PLACEHOLDER_OPTION = { value: "", label: "Select listing type" };

type PostingAsSectionProps = {
  value: PostingAsId | "";
  onChange: (value: PostingAsId) => void;
};

export default function PostingAsSection({ value, onChange }: PostingAsSectionProps) {
  const selectedLabel = STAFF_LISTING_TYPE_OPTIONS.find((option) => option.value === value)?.label;

  return (
    <>
      <section className={`${POST_PROPERTY_SECTION} mt-8 sm:mt-10`}>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex items-start gap-3.5 sm:gap-4">
            <span className={POST_PROPERTY_SECTION_ACCENT} aria-hidden />
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 ring-1 ring-sky-200/70">
              <UserCog className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h2 className={POST_PROPERTY_SECTION_TITLE}>
                How would you like to list the property?
              </h2>
              <p className={POST_PROPERTY_SECTION_DESC}>
                Select a listing type to continue with the relevant property form.
              </p>
            </div>
          </div>

          <div className="w-full md:max-w-xs">
            <CustomDropdown
              id="staff-posting-as"
              label="Listing type"
              staticLabel
              value={value}
              options={[PLACEHOLDER_OPTION, ...STAFF_LISTING_TYPE_OPTIONS]}
              onChange={(next) => {
                if (isPostingAsId(next)) {
                  onChange(next);
                }
              }}
            />
          </div>
        </div>

        {selectedLabel ? (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800 ring-1 ring-sky-200/70 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500" aria-hidden />
            Showing the {selectedLabel} form
          </p>
        ) : null}
      </section>

      {selectedLabel ? null : (
        <section
          className="relative mt-6 flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-linear-to-brrom-white via-white to-sky-50/35 px-4 py-12 text-center sm:mt-8 sm:min-h-72x-6 sm:py-14"
          role="status"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-8 ring-sky-50/60">
            <Users className="h-6 w-6 text-navy-blue" strokeWidth={1.75} aria-hidden />
          </span>
          <h3 className="font-display mt-6 text-lg font-bold tracking-tight text-slate-800 sm:text-xl">
            Choose a listing type
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
            Select a listing type above to start filling the property details.
          </p>
        </section>
      )}
    </>
  );
}
