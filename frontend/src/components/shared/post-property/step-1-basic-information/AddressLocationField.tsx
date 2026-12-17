import { useMemo } from "react";
import PostPropertyInput from "../components/PostPropertyInput";
import PostPropertyRequiredAsterisk from "../components/PostPropertyRequiredAsterisk";
import {
  getCityOptions,
  getLocalityOptions,
  getStateOptions,
  type IndianState,
} from "@/data/indianStatesCities";
import PostPropertyFieldSection from "../components/PostPropertyFieldSection";
import type {
  AddressLocationFieldErrors,
  AddressLocationValues,
} from "../config/postPropertyForm.shared";
import { usePostPropertyReadOnly } from "../config/postPropertyReadOnly";
import LocationPickerField from "./LocationPickerField";

const DEFAULT_PROJECT_NAME_LABEL = "Name of Society / Building / Project Name";

const DEFAULT_UNIT_NUMBER_LABEL = "Flat / House / Shop number";

const DROPDOWN_PLACEHOLDER_CLASS = "font-medium text-slate-700";

function requiredDropdownPlaceholder(label: string) {
  return {
    value: "",
    label: (
      <>
        {label}
        <PostPropertyRequiredAsterisk />
      </>
    ),
    menuHidden: true,
  };
}

export default function AddressLocationField({
  values,
  onChange,
  errors = {},
  hideUnitFields = false,
  projectNameRequired = true,
  projectNameLabel = DEFAULT_PROJECT_NAME_LABEL,
  unitNumberLabel = DEFAULT_UNIT_NUMBER_LABEL,
}: {
  projectNameLabel?: string;
  unitNumberLabel?: string;
  hideUnitFields?: boolean;
  projectNameRequired?: boolean;
  values: AddressLocationValues;
  onChange: <K extends keyof AddressLocationValues>(
    field: K,
    value: AddressLocationValues[K],
  ) => void;
  errors?: AddressLocationFieldErrors;
}) {
  const readOnly = usePostPropertyReadOnly();
  const stateOptions = useMemo(
    () => [
      requiredDropdownPlaceholder("State"),
      ...getStateOptions().filter((option) => option.value),
    ],
    [],
  );

  const cityOptions = useMemo(() => {
    const options = values.state
      ? getCityOptions(values.state).filter((option) => option.value)
      : [];
    const withSelected =
      values.city && !options.some((o) => o.value === values.city)
        ? [...options, { value: values.city, label: values.city }]
        : options;
    return [requiredDropdownPlaceholder("City"), ...withSelected];
  }, [values.state, values.city]);

  const localityOptions = useMemo(() => {
    const options = getLocalityOptions(values.state, values.city);
    const withSelected =
      values.locality && !options.some((o) => o.value === values.locality)
        ? [...options, { value: values.locality, label: values.locality }]
        : options;
    return [requiredDropdownPlaceholder("Locality"), ...withSelected];
  }, [values.state, values.city, values.locality]);

  const handleStateChange = (state: IndianState | "") => {
    if (state === values.state) return;
    onChange("state", state);
    onChange("city", "");
    onChange("locality", "");
  };

  const handleCityChange = (city: string) => {
    onChange("city", city);
    const isLocalityInCity = getLocalityOptions(values.state, city).some(
      (option) => option.value === values.locality,
    );
    if (!isLocalityInCity) onChange("locality", "");
  };

  return (
    <PostPropertyFieldSection
      title="Address / Location"
      description="Provide the complete address so buyers can find your property easily"
    >
      <div className="space-y-5 md:space-y-6">
        {hideUnitFields ? null : (
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <PostPropertyInput
              id="blockNo"
              label="Block No."
              variant="underline"
              prominentLabel
              compactProminentLabel
              error={errors.blockNo}
              value={values.blockNo}
              onChange={(value) => onChange("blockNo", value)}
            />
            <PostPropertyInput
              id="flatNumber"
              label={unitNumberLabel}
              variant="underline"
              prominentLabel
              compactProminentLabel
              error={errors.flatNumber}
              value={values.flatNumber}
              onChange={(value) => onChange("flatNumber", value)}
            />
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <PostPropertyInput
            id="projectName"
            label={`${projectNameLabel}${projectNameRequired ? "*" : ""}`}
            variant="underline"
            prominentLabel
            compactProminentLabel
            value={values.projectName}
            error={errors.projectName}
            onChange={(value) => onChange("projectName", value)}
          />
          <PostPropertyInput
            id="state"
            ariaLabel="State"
            placeholderClassName={DROPDOWN_PLACEHOLDER_CLASS}
            variant="underline"
            prominentLabel
            compactProminentLabel
            searchable
            searchPlaceholder="Search state"
            options={stateOptions}
            value={values.state}
            error={errors.state}
            onChange={(value) => handleStateChange(value as IndianState | "")}
            dropdownMenuClassName="z-20 max-h-60 overflow-auto rounded-xl border border-slate-200 bg-white pb-1 shadow-lg shadow-slate-900/10"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <PostPropertyInput
            id="city"
            ariaLabel="City"
            placeholderClassName={DROPDOWN_PLACEHOLDER_CLASS}
            variant="underline"
            prominentLabel
            compactProminentLabel
            searchable
            searchPlaceholder="Search city"
            options={cityOptions}
            value={values.city}
            error={errors.city}
            onChange={handleCityChange}
            dropdownMenuClassName="z-20 max-h-60 overflow-auto rounded-xl border border-slate-200 bg-white pb-1 shadow-lg shadow-slate-900/10"
          />
          <PostPropertyInput
            id="locality"
            ariaLabel="Locality"
            placeholderClassName={DROPDOWN_PLACEHOLDER_CLASS}
            variant="underline"
            prominentLabel
            compactProminentLabel
            searchable
            searchPlaceholder="Search locality"
            options={localityOptions}
            value={values.locality}
            error={errors.locality}
            onChange={(value) => onChange("locality", value)}
            dropdownMenuClassName="z-20 max-h-60 overflow-auto rounded-xl border border-slate-200 bg-white pb-1 shadow-lg shadow-slate-900/10"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <PostPropertyInput
            id="addressLine2"
            label="Address"
            variant="underline"
            prominentLabel
            compactProminentLabel
            value={values.addressLine2}
            onChange={(value) => onChange("addressLine2", value)}
          />
          <PostPropertyInput
            id="landmark"
            label="Landmark"
            variant="underline"
            prominentLabel
            compactProminentLabel
            value={values.landmark}
            onChange={(value) => onChange("landmark", value)}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <PostPropertyInput
            id="pinCode"
            label="Pin Code*"
            type="number"
            variant="underline"
            prominentLabel
            compactProminentLabel
            value={values.pinCode}
            error={errors.pinCode}
            onChange={(value) =>
              onChange("pinCode", value.replace(/\D/g, "").slice(0, 6))
            }
          />
        </div>

        <div>
          <p className="mb-2.5 text-sm font-semibold text-slate-700">Pin exact location on map</p>
          <LocationPickerField
            latitude={values.latitude}
            longitude={values.longitude}
            onChange={(latitude, longitude) => {
              onChange("latitude", latitude);
              onChange("longitude", longitude);
            }}
          />
        </div>

        <div>
          <label
            htmlFor="propertyDescription"
            className="mb-2.5 block text-sm font-semibold text-slate-700"
          >
            Property Description
            <PostPropertyRequiredAsterisk />
          </label>
          <textarea
            id="propertyDescription"
            value={values.propertyDescription}
            rows={5}
            readOnly={readOnly}
            aria-invalid={Boolean(errors.propertyDescription)}
            placeholder="Describe your property, highlights, and nearby amenities"
            onChange={(event) =>
              onChange("propertyDescription", event.target.value)
            }
            className={`w-full resize-y border-0 border-b bg-transparent px-0 pb-2.5 pt-2 text-sm font-medium leading-relaxed text-slate-600 outline-none transition-colors placeholder:text-slate-400 ${
              errors.propertyDescription
                ? "border-red-500 focus:border-red-500"
                : "border-slate-300 focus:border-sky-600"
            }`}
          />
          {errors.propertyDescription ? (
            <p className="mt-1 text-sm text-red-500" role="alert">
              {errors.propertyDescription}
            </p>
          ) : null}
        </div>
      </div>
    </PostPropertyFieldSection>
  );
}
