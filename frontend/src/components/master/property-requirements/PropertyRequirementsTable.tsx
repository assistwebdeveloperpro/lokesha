import { Building2, CalendarDays, FileText, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import type { AdminPropertyRequirement } from "@/services/master/adminPropertyRequirements.service";
import {
  chipClassName,
  DEFAULT_LISTING_TYPE_STYLE,
  formatAbsoluteTime,
  formatRelativeTime,
  getInitials,
  iconBubbleClassName,
  LISTING_TYPE_LABEL,
  LISTING_TYPE_STYLE,
} from "@/components/master/leads/leadsShared";
import { formatPriceAmount } from "@/components/user/dashboard/manage-properties/managePropertiesShared";
import {
  formatAreaValue,
  formatBedrooms,
  formatRange,
  getConstructionStatusLabel,
  getSubmittedAsLabel,
  getPropertyTypeLabel,
  getSubTypeLabel,
  REQUIREMENT_COLUMNS,
  REQUIREMENT_GRID_CLASS,
  REQUIREMENT_TABLE_MIN_WIDTH_CLASS,
} from "./propertyRequirementsShared";

type RequirementItemProps = { requirement: AdminPropertyRequirement };

function ListingTypeChip({ listingType }: { listingType: string }) {
  return (
    <span className={`${chipClassName} ${LISTING_TYPE_STYLE[listingType] ?? DEFAULT_LISTING_TYPE_STYLE}`}>
      {LISTING_TYPE_LABEL[listingType] ?? listingType}
    </span>
  );
}

function SubTypeChips({ subTypes }: { subTypes: string[] }) {
  if (subTypes.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {subTypes.map((subType) => (
        <span key={subType} className={chipClassName}>
          {getSubTypeLabel(subType)}
        </span>
      ))}
    </div>
  );
}

function BudgetAndArea({ requirement }: RequirementItemProps) {
  const budget = formatRange(requirement.budgetMin, requirement.budgetMax, formatPriceAmount);
  const area = formatRange(requirement.areaMin, requirement.areaMax, formatAreaValue);
  if (!budget && !area) return <span className="text-sm text-slate-400">-</span>;

  return (
    <div className="min-w-0 space-y-1">
      {budget ? <p className="text-sm font-semibold text-slate-900">{budget}</p> : null}
      {area ? <p className="text-xs font-medium text-slate-600">{area}</p> : null}
    </div>
  );
}

function EmptyValue() {
  return <span className="text-sm text-slate-400">-</span>;
}

function ConstructionStatusChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit items-center rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
      {children}
    </span>
  );
}

function Preferences({ requirement }: RequirementItemProps) {
  if (!requirement.submittedAs && !requirement.whatsappUpdates) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {requirement.submittedAs ? (
        <span className={chipClassName}>Submitted as: {getSubmittedAsLabel(requirement.submittedAs)}</span>
      ) : null}
      {requirement.whatsappUpdates ? (
        <span className="inline-flex w-fit items-center rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
          WhatsApp updates
        </span>
      ) : null}
    </div>
  );
}

function UserDetails({ user }: { user: AdminPropertyRequirement["user"] }) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <span
        className="bg-linear-to-r-navy-blue flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-md ring-2 ring-white"
        aria-hidden
      >
        {getInitials(user.name)}
      </span>
      <div className="min-w-0 space-y-2">
        <p className="truncate text-sm font-bold text-slate-900">{user.name}</p>
        <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <span className={iconBubbleClassName("bg-emerald-50 text-emerald-600")}>
            <Phone className="h-3 w-3" aria-hidden />
          </span>
          {user.mobile}
        </p>
        <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <span className={iconBubbleClassName("bg-sky-50 text-sky-600")}>
            <Mail className="h-3 w-3" aria-hidden />
          </span>
          <span className="truncate" title={user.email}>
            {user.email}
          </span>
        </p>
      </div>
    </div>
  );
}

function RequirementRow({ requirement }: RequirementItemProps) {
  return (
    <li
      className={`border-b border-slate-100 px-6 py-5 transition last:border-b-0 even:bg-slate-50/50 hover:bg-sky-50/40 ${REQUIREMENT_GRID_CLASS}`}
    >
      <UserDetails user={requirement.user} />

      <p
        className="line-clamp-4 min-w-0 whitespace-pre-line wrap-break-word text-sm leading-relaxed text-slate-700"
        title={requirement.requirement}
      >
        {requirement.requirement}
      </p>

      <div className="min-w-0">
        <ListingTypeChip listingType={requirement.listingType} />
      </div>

      <p className="min-w-0 text-sm font-semibold text-slate-900">{getPropertyTypeLabel(requirement.propertyType)}</p>

      <div className="min-w-0">
        {requirement.subTypes.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {requirement.subTypes.map((subType) => (
              <span key={subType} className={chipClassName}>
                {getSubTypeLabel(subType)}
              </span>
            ))}
          </div>
        ) : (
          <EmptyValue />
        )}
      </div>

      <div className="min-w-0">
        <span className="text-sm font-medium text-slate-800">
          {requirement.bedrooms !== null ? formatBedrooms(requirement.bedrooms) : <EmptyValue />}
        </span>
      </div>

      <div className="min-w-0">
        {requirement.constructionStatus ? (
          <ConstructionStatusChip>{getConstructionStatusLabel(requirement.constructionStatus)}</ConstructionStatusChip>
        ) : (
          <EmptyValue />
        )}
      </div>

      <p className="min-w-0 text-sm font-semibold text-slate-900">
        {formatRange(requirement.budgetMin, requirement.budgetMax, formatPriceAmount) ?? <EmptyValue />}
      </p>

      <p className="min-w-0 text-sm font-medium text-slate-800">
        {formatRange(requirement.areaMin, requirement.areaMax, formatAreaValue) ?? <EmptyValue />}
      </p>

      <p
        className="line-clamp-3 min-w-0 wrap-break-word text-sm font-medium leading-relaxed text-slate-800"
        title={requirement.localities.join(", ")}
      >
        {requirement.localities.length > 0 ? requirement.localities.join(", ") : <EmptyValue />}
      </p>

      <p className="min-w-0 wrap-break-word text-sm font-medium text-slate-800">{requirement.city || <EmptyValue />}</p>

      <div className="min-w-0">
        {requirement.submittedAs ? (
          <span className="text-sm font-medium text-slate-800">{getSubmittedAsLabel(requirement.submittedAs)}</span>
        ) : (
          <EmptyValue />
        )}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-800">{formatRelativeTime(requirement.createdAt)}</p>
        <p className="mt-1 text-xs text-slate-500">{formatAbsoluteTime(requirement.createdAt)}</p>
      </div>
    </li>
  );
}

type CardTileProps = { title: string; icon?: ReactNode; className?: string; children: ReactNode };

function CardTile({ title, icon, className = "", children }: CardTileProps) {
  return (
    <div className={`min-w-0 rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-200/70 ${className}`}>
      <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
        {icon}
        {title}
      </p>
      <div className="text-xs font-medium text-slate-800">{children}</div>
    </div>
  );
}

const tileIconClassName = "h-3 w-3 text-slate-600";

function RequirementCard({ requirement }: RequirementItemProps) {
  const { user } = requirement;

  return (
    <li className="space-y-2.5 rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 bg-white p-3 shadow-md shadow-slate-200/70">
      <div className="flex items-center gap-2.5">
        <span
          className="bg-linear-to-r-navy-blue flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white shadow-md"
          aria-hidden
        >
          {getInitials(user.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-bold text-slate-900">{user.name}</p>
          <p className="text-[11px] text-slate-500">{formatRelativeTime(requirement.createdAt)}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <CardTile title="Phone" icon={<Phone className={tileIconClassName} aria-hidden />}>
          {user.mobile}
        </CardTile>
        <CardTile title="Date" icon={<CalendarDays className={tileIconClassName} aria-hidden />}>
          {formatAbsoluteTime(requirement.createdAt)}
        </CardTile>
        <CardTile title="Email" icon={<Mail className={tileIconClassName} aria-hidden />} className="col-span-2">
          <span className="break-all">{user.email}</span>
        </CardTile>
        <CardTile title="Requirement" icon={<FileText className={tileIconClassName} aria-hidden />} className="col-span-2">
          <p className="whitespace-pre-line wrap-break-word font-normal leading-relaxed text-slate-700">
            {requirement.requirement}
          </p>
        </CardTile>
        <CardTile title="Listing Type">
          <ListingTypeChip listingType={requirement.listingType} />
        </CardTile>
        <CardTile title="Property Type">{getPropertyTypeLabel(requirement.propertyType)}</CardTile>
        {requirement.subTypes.length > 0 ? (
          <CardTile title="Sub Type" className="col-span-2">
            <SubTypeChips subTypes={requirement.subTypes} />
          </CardTile>
        ) : null}
        <CardTile title="Budget & Area" className="col-span-2">
          <BudgetAndArea requirement={requirement} />
        </CardTile>
        {requirement.constructionStatus ? (
          <CardTile title="Construction Status">{getConstructionStatusLabel(requirement.constructionStatus)}</CardTile>
        ) : null}
        {requirement.bedrooms !== null ? <CardTile title="Bedrooms">{formatBedrooms(requirement.bedrooms)}</CardTile> : null}
        {requirement.submittedAs || requirement.whatsappUpdates ? (
          <CardTile title="Preferences" className="col-span-2">
            <Preferences requirement={requirement} />
          </CardTile>
        ) : null}
        <CardTile title="Locality" icon={<MapPin className={tileIconClassName} aria-hidden />}>
          <span className="wrap-break-word">{requirement.localities.join(", ")}</span>
        </CardTile>
        <CardTile title="City" icon={<Building2 className={tileIconClassName} aria-hidden />}>
          {requirement.city}
        </CardTile>
      </div>
    </li>
  );
}

type PropertyRequirementsTableProps = {
  requirements: AdminPropertyRequirement[];
};

export default function PropertyRequirementsTable({ requirements }: PropertyRequirementsTableProps) {
  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-slate-200/90 scrollbar-hidden bg-white shadow-sm lg:block">
        <div className={REQUIREMENT_TABLE_MIN_WIDTH_CLASS}>
          <div
            className={`border-b border-slate-200 bg-slate-50 px-6 py-2.5 text-sm font-bold tracking-wide text-slate-600 ${REQUIREMENT_GRID_CLASS}`}
            aria-hidden
          >
            {REQUIREMENT_COLUMNS.map((column) => (
              <span key={column}>{column}</span>
            ))}
          </div>
          <ul>
            {requirements.map((requirement) => (
              <RequirementRow key={requirement.id} requirement={requirement} />
            ))}
          </ul>
        </div>
      </div>

      <ul className="space-y-3 lg:hidden">
        {requirements.map((requirement) => (
          <RequirementCard key={requirement.id} requirement={requirement} />
        ))}
      </ul>
    </>
  );
}
