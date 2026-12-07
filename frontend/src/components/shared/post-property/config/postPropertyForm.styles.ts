export const POST_PROPERTY_SECTION =
  "post-property-section group relative overflow-visible rounded-2xl border border-slate-200/70 bg-gradient-to-br from-white via-white to-sky-50/35 ring-1 ring-slate-100/60 transition-all duration-300 hover:border-sky-200/70 px-3 py-5 sm:p-6";

export const POST_PROPERTY_SECTION_HEADER =
  "relative mb-4 flex items-start gap-3 border-b border-slate-100/90 pb-3 sm:mb-5 sm:gap-4 sm:pb-4";

export const POST_PROPERTY_SECTION_ACCENT =
  "mt-0.5 h-6 w-1 shrink-0 rounded-full bg-gradient-to-b from-sky-400 to-sky-600 shadow-sm shadow-sky-500/25";

export const POST_PROPERTY_SECTION_TITLE =
  "font-display text-base font-bold tracking-tight text-slate-800 sm:text-lg";

export const POST_PROPERTY_SECTION_DESC =
  "mt-1 text-sm font-medium leading-relaxed text-slate-500";

export const POST_PROPERTY_REQUIRED_ASTERISK = "ml-0.5 text-red-500";

export const POST_PROPERTY_STEP_HEADER =
  "post-property-step-header mb-5 flex items-center gap-3 rounded-xl bg-gradient-to-r from-sky-50/90 via-white/80 to-transparent p-3 ring-1 ring-sky-100/70 sm:mb-8 sm:gap-5 sm:p-5";

export const POST_PROPERTY_STEP_ACTIONS =
  "flex flex-col items-stretch justify-center gap-3 border-t border-slate-100/90 bg-linear-to-t from-slate-50/50 to-transparent pt-6 sm:flex-row sm:items-center sm:gap-4 sm:pt-7";

export const POST_PROPERTY_STEP_ACCENT =
  "h-10 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-sky-400 to-sky-600 shadow-sm shadow-sky-500/25";

export const POST_PROPERTY_STEP_TITLE =
  "font-display text-xl font-bold text-slate-800 sm:text-2xl";

export const POST_PROPERTY_STEP_DESC =
  "mt-0.5 text-sm font-medium text-slate-500";

export const POST_PROPERTY_CHIP_SELECTED =
  "border-sky-500 bg-gradient-to-br from-sky-50 to-sky-100/80 text-sky-800 shadow-sm ring-1 ring-sky-500/30";

export const POST_PROPERTY_CHIP_DEFAULT =
  "border-slate-200/90 bg-white text-slate-600 shadow-sm hover:border-sky-200 hover:bg-sky-50/40 hover:text-slate-700";

export const POST_PROPERTY_TILE_SELECTED =
  "border-sky-500 bg-gradient-to-br from-sky-50 to-sky-100/70 text-sky-800 shadow-sm ring-1 ring-sky-500/30";

export const POST_PROPERTY_TILE_DEFAULT =
  "border-slate-200/90 bg-white text-slate-600 shadow-sm hover:border-sky-200 hover:bg-sky-50/35 hover:text-slate-700";

export const POST_PROPERTY_CHECKBOX_ROW =
  "flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200/80 bg-gradient-to-r from-slate-50/60 to-white px-4 py-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04)] transition hover:border-sky-200/80 hover:from-sky-50/50 hover:to-white hover:shadow-[0_4px_14px_rgba(14,165,233,0.1),0_2px_4px_rgba(15,23,42,0.05)]";

export const POST_PROPERTY_TWO_COLUMN_GRID =
  "grid w-full gap-4 md:grid-cols-2 md:gap-6";

export const POST_PROPERTY_INNER_PANEL =
  "rounded-xl border border-slate-200/70 bg-gradient-to-br from-slate-50/50 via-white to-white p-3 sm:p-5";

export const POST_PROPERTY_EXPANDABLE_GROUP =
  "overflow-hidden rounded-xl border border-slate-200/80 bg-white/90 shadow-sm";

export const POST_PROPERTY_EXPANDABLE_TRIGGER =
  "flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-sky-50/40";

export const POST_PROPERTY_EXPANDABLE_GROUP_TITLE =
  "text-sm font-bold text-slate-600";

export const POST_PROPERTY_SUBSECTION_LABEL =
  "mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500";

export const POST_PROPERTY_BHK_PANEL =
  "space-y-4 rounded-xl border border-slate-200/80 bg-gradient-to-br from-sky-50/25 via-white to-white p-3 sm:p-5";

export const POST_PROPERTY_BHK_BADGE =
  "block w-fit rounded-lg bg-gradient-to-br from-sky-500 to-sky-600 px-5 py-1.5 text-center font-display text-sm font-bold text-white shadow-sm shadow-sky-500/25";

export const POST_PROPERTY_PRIMARY_BTN =
  "bg-linear-to-r-navy-blue inline-flex w-full min-w-40 max-w-full sm:w-auto cursor-pointer items-center justify-center rounded-lg px-4 py-3 text-xs font-bold text-white shadow-md shadow-slate-900/15 transition hover:shadow-slate-900/30 active:scale-[0.99] sm:min-w-52 sm:rounded-xl sm:px-8 sm:py-3.5 sm:text-sm sm:shadow-lg sm:shadow-slate-900/20";

export const POST_PROPERTY_SECONDARY_BTN =
  "inline-flex w-full min-w-40 max-w-full cursor-pointer items-center justify-center rounded-lg border border-navy-blue sm:w-auto bg-white px-4 py-3 text-xs font-bold text-navy-blue transition hover:bg-sky-50 active:scale-[0.99] sm:min-w-52 sm:rounded-xl sm:px-8 sm:py-3.5 sm:text-sm";

export const POST_PROPERTY_BACK_BTN =
  "inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-linear-to-r-navy-blue text-white px-3 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50 active:scale-[0.99]"

export function postPropertyChipClass(isSelected: boolean) {
  return `inline-flex cursor-pointer items-center justify-center rounded-xl border font-semibold transition-all ${
    isSelected ? POST_PROPERTY_CHIP_SELECTED : POST_PROPERTY_CHIP_DEFAULT
  }`;
}

export function postPropertyTileClass(isSelected: boolean) {
  return `group transition-all hover:cursor-pointer ${
    isSelected ? POST_PROPERTY_TILE_SELECTED : POST_PROPERTY_TILE_DEFAULT
  }`;
}
