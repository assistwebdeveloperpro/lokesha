"use client";

import { Filter, Search } from "lucide-react";
import type { CSSProperties } from "react";
import CustomDropdown, { type DropdownOption } from "@/components/shared/CustomDropdown";
import { getDropdownFilterStyle } from "@/components/shared/ui/filterWidth";
import { useResetState } from "@/hooks/useResetState";
import {
  MANAGE_ROLE_FILTER_OPTIONS,
  MANAGE_STATUS_FILTER_OPTIONS,
  type ListedByRoleFilter,
} from "./managePropertiesFilterOptions";
import type { ManageFilterOptions } from "@/services/master/adminManageProperties.service";
import type { ManagePropertyFilters } from "./useManageProperties";

type ManagePropertiesFilterPanelProps = {
  applied: ManagePropertyFilters;
  onApply: (filters: ManagePropertyFilters) => void;
  filterOptions: ManageFilterOptions;
  isLoading?: boolean;
};

const toDropdownOptions = (values: string[], allLabel: string) => [
  { value: "", label: allLabel },
  ...values.map((value) => ({ value, label: value })),
];

const getFilterWidthVar = (label: string, options: DropdownOption[]) =>
  ({ "--filter-width": getDropdownFilterStyle(label, options).width }) as CSSProperties;

const fieldClassName =
  "w-full min-h-11 appearance-none rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-3.5 text-sm font-medium text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20";

export default function ManagePropertiesFilterPanel({
  applied,
  onApply,
  filterOptions,
  isLoading = false,
}: ManagePropertiesFilterPanelProps) {
  const [projectName, setProjectName] = useResetState(() => applied.projectName, [applied]);
  const [role, setRole] = useResetState<ListedByRoleFilter>(() => applied.role, [applied]);
  const [status, setStatus] = useResetState(() => applied.status, [applied]);
  const [city, setCity] = useResetState(() => applied.city, [applied]);
  const [locality, setLocality] = useResetState(() => applied.locality, [applied]);

  const cityOptions = toDropdownOptions(filterOptions.cities, "All cities");
  const localityOptions = toDropdownOptions(filterOptions.localities, "All localities");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onApply({ projectName: projectName.trim(), role, status, city, locality });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white via-slate-50/80 to-sky-50/40 p-3 shadow-[0_1px_3px_rgba(15,23,42,.06),0_8px_24px_rgba(15,23,42,.04)] sm:p-5 [&_label]:text-[13px] [&_label]:font-semibold sm:[&_label]:text-[15px]"
    >
      <div className="mb-4 flex items-center gap-2.5">
        <span className="bg-linear-to-r-navy-blue flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-md">
          <Filter className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 sm:text-lg">Filters</h2>
          <p className="text-xs text-slate-500 sm:text-sm">Narrow listings by project, city, locality, role, or status</p>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-3 sm:gap-4">
        <div className="min-w-0 w-full sm:w-auto sm:min-w-64 sm:flex-[1.6]">
          <label htmlFor="manage-filter-project" className="mb-1.5 block text-sm font-medium text-slate-700">
            Project name
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              id="manage-filter-project"
              type="search"
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="Search project"
              className={`${fieldClassName} focus:border-slate-200/90! focus:ring-0!`}
              autoComplete="off"
            />
          </div>
        </div>

        <div
          className="min-w-0 w-full sm:w-(--filter-width) sm:max-w-full"
          style={getFilterWidthVar("City", cityOptions)}
        >
          <CustomDropdown
            id="manage-filter-city"
            label="City"
            staticLabel
            variant="boxed"
            searchable
            searchPlaceholder="Search city"
            value={city}
            options={cityOptions}
            onChange={setCity}
          />
        </div>

        <div
          className="min-w-0 w-full sm:w-(--filter-width) sm:max-w-full"
          style={getFilterWidthVar("Locality", localityOptions)}
        >
          <CustomDropdown
            id="manage-filter-locality"
            label="Locality"
            staticLabel
            variant="boxed"
            searchable
            searchPlaceholder="Search locality"
            value={locality}
            options={localityOptions}
            onChange={setLocality}
          />
        </div>

        <div
          className="min-w-0 w-full sm:w-(--filter-width) sm:max-w-full"
          style={getFilterWidthVar("Role", MANAGE_ROLE_FILTER_OPTIONS)}
        >
          <CustomDropdown
            id="manage-filter-role"
            label="Role"
            staticLabel
            variant="boxed"
            value={role}
            options={MANAGE_ROLE_FILTER_OPTIONS}
            onChange={(next) => setRole(next as ListedByRoleFilter)}
          />
        </div>

        <div
          className="min-w-0 w-full sm:w-(--filter-width) sm:max-w-full"
          style={getFilterWidthVar("Status", MANAGE_STATUS_FILTER_OPTIONS)}
        >
          <CustomDropdown
            id="manage-filter-status"
            label="Status"
            staticLabel
            variant="boxed"
            value={status}
            options={MANAGE_STATUS_FILTER_OPTIONS}
            onChange={(next) => setStatus(next as ManagePropertyFilters["status"])}
          />
        </div>

        <div className="w-full sm:w-auto sm:shrink-0">
          <button
            type="submit"
            disabled={isLoading}
            className="bg-linear-to-r-navy-blue inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold text-white shadow-md transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-34"
          >
            <Filter className="h-4 w-4" aria-hidden />
            Filter
          </button>
        </div>
      </div>
    </form>
  );
}
