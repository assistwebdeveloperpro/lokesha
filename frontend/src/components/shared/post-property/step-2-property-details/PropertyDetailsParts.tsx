import type { ReactNode } from "react";
import ChipSelectField from "../components/ChipSelectField";
import PostPropertyFieldSection from "../components/PostPropertyFieldSection";
import PostPropertyInput from "../components/PostPropertyInput";
import {
  SAMPLE_HOUSE_AVAILABILITY_OPTIONS,
  type SampleHouseAvailabilityId,
} from "@/components/master/post-property/postPropertyProjectDetails";
import { usePostPropertyReadOnly } from "../config/postPropertyReadOnly";
import type { SaleDetailsConfig } from "../config/postPropertySaleConfig";
import {
  AGE_OF_CONSTRUCTION_OPTIONS,
  AREA_TYPE_OPTIONS,
  CONSTRUCTION_STATUS_OPTIONS,
  LAND_AREA_TYPE_OPTIONS,
  getCurrentMonthValue,
  PROPERTY_TRANSACTION_OPTIONS,
  BASEMENT_FLOOR_OPTIONS,
  formatFloorConfiguration,
  getFloorNumberOptionGroups,
  getPossessionDateInputMax,
  getPossessionDateInputMin,
  numberOptions,
  type AgeOfConstructionId,
  type AreaTypeId,
  type ConstructionStatusId,
  type PropertyDetailsFieldErrors,
  type PropertyDetailsValues,
} from "../config/postPropertyForm.shared";
import {
  POST_PROPERTY_CHECKBOX_ROW,
  POST_PROPERTY_TWO_COLUMN_GRID,
  postPropertyChipClass,
} from "../config/postPropertyForm.styles";

export type PropertyDetailsPartProps = {
  values: PropertyDetailsValues;
  onChange: <K extends keyof PropertyDetailsValues>(
    field: K,
    value: PropertyDetailsValues[K],
  ) => void;
  errors: PropertyDetailsFieldErrors;
  sampleHouse?: SampleHouseField;
};

// Builder only radio group shown inside the transaction and construction section
export type SampleHouseField = {
  value: SampleHouseAvailabilityId | "";
  onChange: (value: SampleHouseAvailabilityId) => void;
};

export function SampleHouseAvailabilityField({
  sampleHouse,
}: {
  sampleHouse?: SampleHouseField;
}) {
  const readOnly = usePostPropertyReadOnly();

  if (!sampleHouse) {
    return null;
  }

  return (
    <div
      className="mt-6"
      role="radiogroup"
      aria-labelledby="sampleHouseAvailabilityLabel"
      aria-describedby="sampleHouseAvailabilityHint"
    >
      <p
        id="sampleHouseAvailabilityLabel"
        className="text-base font-medium text-slate-700"
      >
        Is a sample house available for site visits?
      </p>
      <p
        id="sampleHouseAvailabilityHint"
        className="mt-1 text-xs font-medium leading-relaxed text-slate-500"
      >
        Select whether buyers can visit a sample unit to see the actual layout, interiors and
        finishing.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {SAMPLE_HOUSE_AVAILABILITY_OPTIONS.map((option) => {
          const isSelected = sampleHouse.value === option.value;

          return (
            <label
              key={option.value}
              className={`group w-full whitespace-nowrap sm:w-fit sm:max-w-full ${POST_PROPERTY_CHECKBOX_ROW} ${
                isSelected ? "border-sky-300 from-sky-50/60" : ""
              } ${readOnly ? "cursor-default" : ""}`}
            >
              <input
                type="radio"
                name="sampleHouseAvailability"
                value={option.value}
                checked={isSelected}
                disabled={readOnly}
                onChange={() => sampleHouse.onChange(option.value)}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-slate-300 bg-white transition-colors group-hover:border-sky-400 peer-checked:border-sky-600 peer-focus-visible:ring-2 peer-focus-visible:ring-sky-500/30"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full bg-sky-600 transition-transform ${
                    isSelected ? "scale-100" : "scale-0"
                  }`}
                />
              </span>
              <span
                className={`text-sm ${
                  isSelected ? "font-semibold text-slate-900" : "font-medium text-slate-600"
                }`}
              >
                {option.label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export const areaTypeDropdownOptions = [
  { value: "", label: "Select unit" },
  ...AREA_TYPE_OPTIONS.map((option) => ({
    value: option.value,
    label: option.label,
  })),
];

export const dropdownMenuClassName =
  "absolute left-0 z-50 mt-1 max-h-60 w-full min-w-full overflow-auto rounded-xl border border-slate-200 bg-white py-1 shadow-lg shadow-slate-900/10";

const checkboxClassName =
  "h-4.5 w-4.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500";

export function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className={POST_PROPERTY_CHECKBOX_ROW}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className={checkboxClassName}
      />
      <span className="text-sm font-semibold text-slate-800">{label}</span>
    </label>
  );
}

export function MultiChipSelectField({
  legend,
  required = false,
  options,
  value,
  onChange,
  error,
}: {
  legend: string;
  required?: boolean;
  options: string[];
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
}) {
  return (
    <PostPropertyFieldSection title={legend} required={required}>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => {
          const isSelected = value.includes(option);

          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                onChange(
                  isSelected
                    ? value.filter((item) => item !== option)
                    : [...value, option],
                )
              }
              className={`${postPropertyChipClass(isSelected)} min-w-11 px-3.5 py-2.5 text-sm sm:min-w-12 sm:px-4`}
            >
              {option}
            </button>
          );
        })}
      </div>
      {error ? (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {error}
        </p>
      ) : null}
    </PostPropertyFieldSection>
  );
}

function AreaTypeSelect({
  id,
  label,
  value,
  error,
  options = areaTypeDropdownOptions,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  options?: { value: string; label: string }[];
  onChange: (value: AreaTypeId | "") => void;
}) {
  return (
    <PostPropertyInput
      id={id}
      label={label}
      variant="underline"
      staticLabel
      options={options}
      value={value}
      error={error}
      onChange={(next) => onChange(next as AreaTypeId | "")}
      dropdownMenuClassName={dropdownMenuClassName}
    />
  );
}

export const landAreaTypeDropdownOptions = [
  { value: "", label: "Select unit" },
  ...LAND_AREA_TYPE_OPTIONS.map((option) => ({
    value: option.value,
    label: option.label,
  })),
];

export type AreaMaxField = { value: string; onChange: (value: string) => void };

// Optional builder "Max" inputs shown next to the plot / terrace area number
export type AreaMaxFields = { plot?: AreaMaxField; terrace?: AreaMaxField };

function AreaMaxInput({ id, label, field }: { id: string; label: string; field: AreaMaxField }) {
  return (
    <PostPropertyInput
      id={id}
      label={label}
      placeholder="e.g. 1000"
      variant="underline"
      type="number"
      staticLabel
      value={field.value}
      onChange={field.onChange}
    />
  );
}

// Plot area / length / breadth and terrace area rows shown inside Area Details
export function AreaExtraFields({
  values,
  onChange,
  errors,
  cfg,
  maxFields,
}: PropertyDetailsPartProps & { cfg: SaleDetailsConfig; maxFields?: AreaMaxFields }) {
  const plotStar = cfg.plotArea === "required" ? "*" : "";

  return (
    <>
      {cfg.plotArea !== "hidden" ? (
        <>
          <div
            className={`grid gap-4 md:gap-6 ${maxFields?.plot ? "md:grid-cols-3" : "md:grid-cols-2"}`}
          >
            <PostPropertyInput
              id="plotAreaNumber"
              label={`Plot Area Number${plotStar}`}
              placeholder="Enter plot area"
              variant="underline"
              type="number"
              staticLabel
              value={values.plotAreaNumber}
              error={errors.plotAreaNumber}
              onChange={(value) => onChange("plotAreaNumber", value)}
            />
            {maxFields?.plot ? (
              <AreaMaxInput id="plotAreaMax" label="Plot Area Max" field={maxFields.plot} />
            ) : null}
            <AreaTypeSelect
              id="plotAreaType"
              label={`Plot Area Type${plotStar}`}
              value={values.plotAreaType}
              error={errors.plotAreaType}
              onChange={(value) => onChange("plotAreaType", value)}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <PostPropertyInput
              id="plotLengthNumber"
              label="Plot Length Number"
              placeholder="Enter plot length"
              variant="underline"
              type="number"
              staticLabel
              value={values.plotLengthNumber}
              onChange={(value) => onChange("plotLengthNumber", value)}
            />
            <AreaTypeSelect
              id="plotLengthType"
              label="Plot Length Type"
              value={values.plotLengthType}
              onChange={(value) => onChange("plotLengthType", value)}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <PostPropertyInput
              id="plotBreadthNumber"
              label="Plot Breadth Number"
              placeholder="Enter plot breadth"
              variant="underline"
              type="number"
              staticLabel
              value={values.plotBreadthNumber}
              onChange={(value) => onChange("plotBreadthNumber", value)}
            />
            <AreaTypeSelect
              id="plotBreadthType"
              label="Plot Breadth Type"
              value={values.plotBreadthType}
              onChange={(value) => onChange("plotBreadthType", value)}
            />
          </div>
        </>
      ) : null}

      {cfg.terraceArea ? (
        <div
          className={`grid gap-4 md:gap-6 ${maxFields?.terrace ? "md:grid-cols-3" : "md:grid-cols-2"}`}
        >
          <PostPropertyInput
            id="terraceAreaNumber"
            label="Terrace Area*"
            placeholder="Enter terrace area"
            variant="underline"
            type="number"
            staticLabel
            value={values.terraceAreaNumber}
            error={errors.terraceAreaNumber}
            onChange={(value) => onChange("terraceAreaNumber", value)}
          />
          {maxFields?.terrace ? (
            <AreaMaxInput id="terraceAreaMax" label="Terrace Area Max" field={maxFields.terrace} />
          ) : null}
          <AreaTypeSelect
            id="terraceAreaType"
            label="Terrace Area Type*"
            value={values.terraceAreaType}
            error={errors.terraceAreaType}
            onChange={(value) => onChange("terraceAreaType", value)}
          />
        </div>
      ) : null}
    </>
  );
}

export function AreaDetailsSection({
  values,
  onChange,
  errors,
  children,
}: PropertyDetailsPartProps & {
  children?: ReactNode;
}) {
  return (
    <PostPropertyFieldSection
      title="Area Details"
      description="Provide either carpet area or super build up area"
    >
      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <PostPropertyInput
            id="carpetAreaNumber"
            label="Carpet Area Number"
            placeholder="Enter carpet area"
            variant="underline"
            type="number"
            staticLabel
            value={values.carpetAreaNumber}
            error={errors.carpetAreaNumber}
            onChange={(value) => onChange("carpetAreaNumber", value)}
          />
          <PostPropertyInput
            id="carpetAreaType"
            label="Carpet Area Type"
            variant="underline"
            staticLabel
            options={areaTypeDropdownOptions}
            value={values.carpetAreaType}
            error={errors.carpetAreaType}
            onChange={(value) =>
              onChange("carpetAreaType", value as AreaTypeId | "")
            }
            dropdownMenuClassName={dropdownMenuClassName}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <PostPropertyInput
            id="superBuildUpNumber"
            label="Super Build up Number"
            placeholder="Enter super build up area"
            variant="underline"
            staticLabel
            value={values.superBuildUpNumber}
            type="number"
            error={errors.superBuildUpNumber}
            onChange={(value) => onChange("superBuildUpNumber", value)}
          />
          <PostPropertyInput
            id="superBuildUpType"
            label="Super Build up Type"
            variant="underline"
            staticLabel
            options={areaTypeDropdownOptions}
            value={values.superBuildUpType}
            error={errors.superBuildUpType}
            onChange={(value) =>
              onChange("superBuildUpType", value as AreaTypeId | "")
            }
            dropdownMenuClassName={dropdownMenuClassName}
          />
        </div>
        {children}
      </div>
    </PostPropertyFieldSection>
  );
}

// Construction status, age and possession date shown without a transaction choice
export function ConstructionAlwaysSections({
  values,
  onChange,
  errors,
}: PropertyDetailsPartProps) {
  return (
    <>
      <PostPropertyFieldSection
        title="Construction Status"
        description="Select construction details"
      >
        <ChipSelectField
          legend="Construction Status"
          required
          bare
          fullWidthOnMobile
          options={CONSTRUCTION_STATUS_OPTIONS.map((option) => option.label)}
          value={
            CONSTRUCTION_STATUS_OPTIONS.find(
              (option) => option.id === values.constructionStatus,
            )?.label ?? ""
          }
          error={errors.constructionStatus}
          onChange={(label) => {
            const match = CONSTRUCTION_STATUS_OPTIONS.find(
              (option) => option.label === label,
            );
            onChange(
              "constructionStatus",
              (match?.id ?? "") as ConstructionStatusId | "",
            );
          }}
        />
        <div className="mt-5">
          <AgeOfConstructionChips
            values={values}
            onChange={onChange}
            errors={errors}
            bare
          />
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-6">
          <PostPropertyInput
            id="possessionDate"
            label="Possession Date*"
            placeholder="Possession Date"
            variant="underline"
            type="date"
            staticLabel
            min={getPossessionDateInputMin(
              values.possessionDate,
              values.constructionStatus,
            )}
            max={getPossessionDateInputMax(values.constructionStatus)}
            value={values.possessionDate}
            error={errors.possessionDate}
            onChange={(value) => onChange("possessionDate", value)}
          />
        </div>
      </PostPropertyFieldSection>
    </>
  );
}

export function TransactionConstructionSections({
  values,
  onChange,
  errors,
  sampleHouse,
}: PropertyDetailsPartProps) {
  return (
    <>
      <PostPropertyFieldSection
        title="Property Transaction & Construction Status"
        description="Select transaction type and related construction details"
      >
        <ChipSelectField
          legend="Property Transaction"
          required
          bare
          options={PROPERTY_TRANSACTION_OPTIONS.map((option) => option.label)}
          value={
            PROPERTY_TRANSACTION_OPTIONS.find(
              (option) => option.id === values.propertyTransaction,
            )?.label ?? ""
          }
          error={errors.propertyTransaction}
          onChange={(label) => {
            const match = PROPERTY_TRANSACTION_OPTIONS.find(
              (option) => option.label === label,
            );
            onChange("propertyTransaction", match?.id ?? "");
          }}
        />

        {values.propertyTransaction === "new" ? (
          <div className="mt-5 space-y-5">
            <ChipSelectField
              legend="Construction Status"
              required
              bare
              fullWidthOnMobile
              options={CONSTRUCTION_STATUS_OPTIONS.map((option) => option.label)}
              value={
                CONSTRUCTION_STATUS_OPTIONS.find(
                  (option) => option.id === values.constructionStatus,
                )?.label ?? ""
              }
              error={errors.constructionStatus}
              onChange={(label) => {
                const match = CONSTRUCTION_STATUS_OPTIONS.find(
                  (option) => option.label === label,
                );
                onChange(
                  "constructionStatus",
                  (match?.id ?? "") as ConstructionStatusId | "",
                );
              }}
            />
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              <PostPropertyInput
                id="possessionDate"
                label="Possession Date*"
                placeholder="Possession Date"
                variant="underline"
                type="date"
                staticLabel
                min={getPossessionDateInputMin(
                  values.possessionDate,
                  values.constructionStatus,
                )}
                max={getPossessionDateInputMax(values.constructionStatus)}
                value={values.possessionDate}
                error={errors.possessionDate}
                onChange={(value) => onChange("possessionDate", value)}
              />
            </div>
          </div>
        ) : null}

        {values.propertyTransaction === "resale" ? (
          <div className="mt-5">
            <AgeOfConstructionChips
              values={values}
              onChange={onChange}
              errors={errors}
              bare
            />
          </div>
        ) : null}

        {values.propertyTransaction === "new" ? (
          <SampleHouseAvailabilityField sampleHouse={sampleHouse} />
        ) : null}
      </PostPropertyFieldSection>
    </>
  );
}

export function AgeOfConstructionChips({
  values,
  onChange,
  errors,
  bare = false,
}: PropertyDetailsPartProps & { bare?: boolean }) {
  return (
    <ChipSelectField
      legend="Age of Construction"
      required
      bare={bare}
      options={AGE_OF_CONSTRUCTION_OPTIONS.map((option) => option.label)}
      value={
        AGE_OF_CONSTRUCTION_OPTIONS.find(
          (option) => option.id === values.ageOfConstruction,
        )?.label ?? ""
      }
      error={errors.ageOfConstruction}
      onChange={(label) => {
        const match = AGE_OF_CONSTRUCTION_OPTIONS.find(
          (option) => option.label === label,
        );
        onChange(
          "ageOfConstruction",
          (match?.id ?? "") as AgeOfConstructionId | "",
        );
      }}
    />
  );
}

const totalFloorsSubsectionTitleClassName =
  "mb-3 text-sm font-bold text-slate-900";

const totalFloorsChipClassName = (isSelected: boolean) =>
  `${postPropertyChipClass(isSelected)} min-w-[2.75rem] px-3.5 py-2.5 text-sm sm:min-w-[3rem] sm:px-4`;

export function TotalFloorsFields({
  values,
  onChange,
  errors,
  showFloorNumber = true,
}: PropertyDetailsPartProps & { showFloorNumber?: boolean }) {
  const { options: floorNumberOptions, moreOptions: floorNumberMoreOptions } =
    getFloorNumberOptionGroups(values.totalFloors);
  const basement = values.basementFloors || "None";
  const exampleConfiguration = formatFloorConfiguration(
    basement,
    values.totalFloors,
  );

  return (
    <>
      <PostPropertyFieldSection title="Total floors in Building" required>
        <div className="divide-y divide-slate-200">
          <div className="pb-4">
            <p className={totalFloorsSubsectionTitleClassName}>Basement</p>
            <div className="flex flex-wrap gap-2.5">
              {BASEMENT_FLOOR_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={basement === option}
                  onClick={() => onChange("basementFloors", option)}
                  className={totalFloorsChipClassName(basement === option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="py-4">
            <p className={totalFloorsSubsectionTitleClassName}>Ground Floor</p>
            <button
              type="button"
              aria-pressed
              disabled
              className={`${totalFloorsChipClassName(true)} cursor-default`}
            >
              G
            </button>
          </div>

          <div className="py-4">
            <ChipSelectField
              bare
              legend="Floors Above Ground"
              legendClassName={totalFloorsSubsectionTitleClassName}
              required
              options={numberOptions(1, 7)}
              value={values.totalFloors}
              error={errors.totalFloors}
              onChange={(value) => onChange("totalFloors", value)}
              moreOptions={numberOptions(8, 100)}
            />
          </div>

          {exampleConfiguration ? (
            <div className="pt-4">
              <p className="text-xs font-medium text-slate-500">
                Example configuration
              </p>
              <p className="mt-1 font-display text-sm font-bold text-sky-600">
                {exampleConfiguration}
              </p>
            </div>
          ) : null}
        </div>
      </PostPropertyFieldSection>

      {showFloorNumber && floorNumberOptions.length > 0 ? (
        <ChipSelectField
          legend="Floor number of your property"
          required
          options={floorNumberOptions}
          value={values.floorNumber}
          error={errors.floorNumber}
          onChange={(value) => onChange("floorNumber", value)}
          moreOptions={floorNumberMoreOptions}
        />
      ) : null}
    </>
  );
}

export function EntranceAvailableRow({
  values,
  onChange,
  errors,
  availableRequired = false,
  availableLabel = "Available From",
  showEntrance = true,
  bare = false,
}: PropertyDetailsPartProps & {
  availableLabel?: string;
  availableRequired?: boolean;
  showEntrance?: boolean;
  bare?: boolean;
}) {
  const sectionTitle = showEntrance ? "Entrance & Availability" : "Availability";

  const fields = (
    <div className={POST_PROPERTY_TWO_COLUMN_GRID}>
      {showEntrance ? (
        <div className="min-w-0">
          <PostPropertyInput
            id="entranceWidth"
            label="Entrance in Meter"
            placeholder="Entrance in Meter"
            variant="underline"
            type="number"
            staticLabel
            value={values.entranceWidth}
            onChange={(value) => onChange("entranceWidth", value)}
          />
        </div>
      ) : null}
      <div className="min-w-0">
        <PostPropertyInput
          id="availableFrom"
          label={`${availableLabel}${availableRequired ? "*" : ""}`}
          placeholder={availableLabel}
          variant="underline"
          type="date"
          staticLabel
          min={getPossessionDateInputMin(
            values.availableFrom,
            values.constructionStatus,
          )}
          value={values.availableFrom}
          error={errors.availableFrom}
          onChange={(value) => onChange("availableFrom", value)}
        />
      </div>
    </div>
  );

  if (bare) {
    return fields;
  }

  return (
    <PostPropertyFieldSection
      title={sectionTitle}
      required={availableRequired}
      description={
        showEntrance
          ? "Add entrance width and availability date"
          : "When the property is available from"
      }
    >
      {fields}
    </PostPropertyFieldSection>
  );
}

export function LeasedOutFields({
  values,
  onChange,
  errors,
  leaseRequired = false,
  mustAnswer = false,
  futureOnly = false,
}: PropertyDetailsPartProps & {
  leaseRequired?: boolean;
  mustAnswer?: boolean;
  futureOnly?: boolean;
}) {
  return (
    <div className="space-y-4">
      {mustAnswer ? (
        <ChipSelectField
          legend="Currently Leased Out"
          required
          options={["Yes", "No"]}
          value={
            values.leasedOutAnswered
              ? values.currentlyLeasedOut
                ? "Yes"
                : "No"
              : ""
          }
          error={errors.currentlyLeasedOut}
          onChange={(label) => {
            const isLeased = label === "Yes";
            onChange("leasedOutAnswered", true);
            onChange("currentlyLeasedOut", isLeased);
            if (!isLeased) {
              onChange("leaseContractTill", "");
            }
          }}
        />
      ) : (
        <CheckboxRow
          label="Currently Leased Out"
          checked={values.currentlyLeasedOut}
          onChange={(checked) => {
            onChange("currentlyLeasedOut", checked);
            if (!checked) {
              onChange("leaseContractTill", "");
            }
          }}
        />
      )}

      {values.currentlyLeasedOut ? (
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <PostPropertyInput
            id="leaseContractTill"
            label={`Lease Contract Till (Month - Year)${leaseRequired ? "*" : ""}`}
            placeholder="Lease Contract Till"
            variant="underline"
            type="month"
            staticLabel
            min={futureOnly ? getCurrentMonthValue() : undefined}
            value={values.leaseContractTill}
            error={errors.leaseContractTill}
            onChange={(value) => onChange("leaseContractTill", value)}
          />
        </div>
      ) : null}
    </div>
  );
}

export function ManagedByField({
  values,
  onChange,
}: Pick<PropertyDetailsPartProps, "values" | "onChange">) {
  return (
    <ChipSelectField
      legend="Managed By"
      options={["Landlord", "Professional", "Care Taker"]}
      value={values.managedBy}
      onChange={(value) => onChange("managedBy", value)}
    />
  );
}
