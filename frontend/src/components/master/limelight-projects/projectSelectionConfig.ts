import { Clock, Crown, Flame, Gem, Rocket, Sparkles, Star, type LucideIcon } from "lucide-react";
import {
  featuredProjectsApi,
  iconicProjectsApi,
  limelightProjectsApi,
  newlyLaunchedProjectsApi,
  popularProjectsApi,
  recentlyAddedProjectsApi,
  type LimelightPropertyCategory,
  type ProjectSelectionApi,
} from "@/services/master/adminLimelightProjects.service";
import { pgFeaturedApi, pgRecentlyAddedApi, pgTopOwnersApi } from "@/services/master/adminPgSelection.service";
import { plotLandFeaturedApi, plotLandRecentlyAddedApi } from "@/services/master/adminPlotLandSelection.service";
import type { DropdownOption } from "@/components/shared/CustomDropdown";
import type { LimelightTab } from "./LimelightCategoryTabs";
import {
  ALL_ROLES_LISTED_BY_OPTIONS,
  BUILDER_STAFF_ADMIN_LISTED_BY_OPTIONS,
  PG_LISTED_BY_OPTIONS,
} from "./limelightShared";

// Everything that differs between the admin screens that pick landing page projects
export type ProjectSelectionConfig = {
  name: string;
  pageTitle: string;
  pageSubtitle: string;
  currentTitle: string;
  icon: LucideIcon;
  showListedByFilter: boolean;
  // Listed by choices, builder and staff only unless set
  listedByOptions?: DropdownOption[];
  showLaunchPeriodFilter?: boolean;
  showCategoryTabs?: boolean;
  // The tabs to show, residential and commercial (plus PG with pgConfig) unless set
  tabs?: LimelightTab[];
  // A section that only ever holds one category, so there are no tabs and no property type filter
  fixedCategory?: LimelightPropertyCategory;
  // What one entry is called in the screen text, projects unless set
  itemName?: string;
  searchPlaceholder?: string;
  // Sections of single listings have no possession or property type filters
  hideProjectFilters?: boolean;
  showPriceFilter?: boolean;
  // Cards show how long ago each listing was published
  showPublishedTime?: boolean;
  // Rupees in one unit of the typed price, a lakh unless set
  priceUnit?: number;
  // Adds a PG/Co-living tab that works on its own selection of PGs
  pgConfig?: ProjectSelectionConfig;
  // Adds a Plots/Lands tab that works on its own selection of plots and lands
  plotLandConfig?: ProjectSelectionConfig;
  api: ProjectSelectionApi;
};

export const LIMELIGHT_SELECTION: ProjectSelectionConfig = {
  name: "Limelight",
  pageTitle: "Limelight Projects",
  pageSubtitle: "Choose the projects featured on the landing page",
  currentTitle: "Currently In Limelight",
  icon: Sparkles,
  showListedByFilter: false,
  showCategoryTabs: true,
  api: limelightProjectsApi,
};

const PG_FEATURED_SELECTION: ProjectSelectionConfig = {
  name: "Featured PG",
  pageTitle: "Featured PG",
  pageSubtitle: "Manage and organize PG/Hostels featured on the PG landing page.",
  currentTitle: "Selected Featured PG/Hostels",
  icon: Star,
  showListedByFilter: false,
  itemName: "PG",
  searchPlaceholder: "Search PG name or listing number",
  hideProjectFilters: true,
  showPriceFilter: true,
  priceUnit: 1,
  api: pgFeaturedApi,
};

const PLOT_LAND_FEATURED_SELECTION: ProjectSelectionConfig = {
  name: "Featured Projects",
  pageTitle: "Featured Projects",
  pageSubtitle: "Manage and organize plots and lands featured on the homepage.",
  currentTitle: "Selected Featured Projects",
  icon: Star,
  showListedByFilter: true,
  listedByOptions: ALL_ROLES_LISTED_BY_OPTIONS,
  itemName: "Plot/Land",
  searchPlaceholder: "Search plot or land name or listing number",
  hideProjectFilters: true,
  api: plotLandFeaturedApi,
};

export const FEATURED_SELECTION: ProjectSelectionConfig = {
  name: "Featured Projects",
  pageTitle: "Featured Projects",
  pageSubtitle:
    "Manage and organize residential, commercial, PG/Co-living and plot/land listings featured on the homepage.",
  currentTitle: "Selected Featured Projects",
  icon: Star,
  showListedByFilter: true,
  showCategoryTabs: true,
  tabs: ["residential", "commercial", "pg", "plot-land"],
  pgConfig: PG_FEATURED_SELECTION,
  plotLandConfig: PLOT_LAND_FEATURED_SELECTION,
  api: featuredProjectsApi,
};

export const ICONIC_SELECTION: ProjectSelectionConfig = {
  name: "Iconic Projects",
  pageTitle: "Iconic Projects",
  pageSubtitle: "Manage and organize residential projects shown as iconic on the homepage.",
  currentTitle: "Selected Iconic Projects",
  icon: Gem,
  showListedByFilter: true,
  fixedCategory: "residential",
  api: iconicProjectsApi,
};

export const POPULAR_SELECTION: ProjectSelectionConfig = {
  name: "Popular Projects",
  pageTitle: "Popular Projects",
  pageSubtitle:
    "Manage and organize residential and commercial projects shown as popular on the homepage.",
  currentTitle: "Selected Popular Projects",
  icon: Flame,
  showListedByFilter: true,
  showCategoryTabs: true,
  api: popularProjectsApi,
};

export const NEWLY_LAUNCHED_SELECTION: ProjectSelectionConfig = {
  name: "Newly Launched Projects",
  pageTitle: "Newly Launched Projects",
  pageSubtitle:
    "Manage and organize residential and commercial projects shown as newly launched on the homepage.",
  currentTitle: "Selected Newly Launched Projects",
  icon: Rocket,
  showListedByFilter: true,
  showLaunchPeriodFilter: true,
  showCategoryTabs: true,
  api: newlyLaunchedProjectsApi,
};

const PLOT_LAND_RECENTLY_ADDED_SELECTION: ProjectSelectionConfig = {
  name: "Recently Added",
  pageTitle: "Recently Added Projects",
  pageSubtitle: "Manage and organize plots and lands shown as recently added on the homepage.",
  currentTitle: "Selected Recently Added Projects",
  icon: Clock,
  showListedByFilter: true,
  listedByOptions: ALL_ROLES_LISTED_BY_OPTIONS,
  itemName: "Plot/Land",
  searchPlaceholder: "Search plot or land name or listing number",
  hideProjectFilters: true,
  api: plotLandRecentlyAddedApi,
};

export const RECENTLY_ADDED_SELECTION: ProjectSelectionConfig = {
  name: "Recently Added",
  pageTitle: "Recently Added Projects",
  pageSubtitle:
    "Manage and organize commercial projects and plots/lands shown as recently added on the homepage.",
  currentTitle: "Selected Recently Added Projects",
  icon: Clock,
  showListedByFilter: true,
  listedByOptions: BUILDER_STAFF_ADMIN_LISTED_BY_OPTIONS,
  showCategoryTabs: true,
  tabs: ["commercial", "plot-land"],
  plotLandConfig: PLOT_LAND_RECENTLY_ADDED_SELECTION,
  api: recentlyAddedProjectsApi,
};

export const PG_RECENTLY_ADDED_SELECTION: ProjectSelectionConfig = {
  name: "Recently Added PG",
  pageTitle: "Recently Added PG",
  pageSubtitle: "Manage and organize PG/Hostels shown as recently added on the PG landing page.",
  currentTitle: "Selected Recently Added PG/Hostels",
  icon: Clock,
  showListedByFilter: true,
  listedByOptions: PG_LISTED_BY_OPTIONS,
  itemName: "PG",
  searchPlaceholder: "Search PG name or listing number",
  hideProjectFilters: true,
  showPriceFilter: true,
  showPublishedTime: true,
  priceUnit: 1,
  api: pgRecentlyAddedApi,
};

export const PG_TOP_OWNERS_SELECTION: ProjectSelectionConfig = {
  name: "Top PG Owners",
  pageTitle: "Top PG Owners",
  pageSubtitle: "Manage and organize the PG owners shown as top owners on the PG landing page.",
  currentTitle: "Selected Top PG Owners",
  icon: Crown,
  showListedByFilter: false,
  itemName: "PG",
  searchPlaceholder: "Search PG name or listing number",
  hideProjectFilters: true,
  api: pgTopOwnersApi,
};
