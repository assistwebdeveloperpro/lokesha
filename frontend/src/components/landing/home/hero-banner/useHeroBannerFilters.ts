"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { recordRecentSearch } from "@/components/landing/recent-searches/recordRecentSearch";
import {
  ALL_INDIA_LABEL,
  CITY_CHANGE_EVENT,
  readStoredLocation,
  storeCity,
} from "@/components/shared/layout/city-selector/citySelector.shared";
import { useHeaderCity } from "@/components/shared/layout/city-selector/useHeaderCity";
import {
  readStoredHeroFilters,
  storeHeroFilters,
} from "./heroFiltersStorage";
import { buildLandingUrl } from "@/lib/property-search-url/buildLandingUrl";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import {
  HOME_PATH,
  LANDING_URL_CHANGE_EVENT,
} from "@/lib/property-search-url/landingUrl.config";
import { SEARCH_ERROR_MESSAGE } from "@/lib/property-search-url/searchUrl.config";
import { applyLandingDocumentMetadata } from "@/lib/seo/applyLandingDocumentMetadata";
import {
  AREA_RANGE,
  CATEGORIES,
  DEFAULT_HERO_DESCRIPTION,
  DEFAULT_HERO_TITLE,
  COMMERCIAL_TRANSACTION_OPTIONS,
  DEFAULT_TRANSACTION_OPTIONS,
  PLOT_LAND_TRANSACTION_OPTIONS,
  DEFAULT_BUDGET,
  NEW_PROJECTS_HREF,
  PG_BUDGET,
  PROPERTY_TYPES,
  categoryPropertyLabel,
  defaultPropertyTypes,
  filterSectionsForCategory,
  type FilterSection,
  type PropertyCategory,
  type SearchTag,
  type SimpleDropdown,
  type TransactionType,
} from "./heroBanner.shared";
import { buildHeroSearchCriteria } from "./heroSearchCriteria";
import { resolveSearchTag } from "./heroSearchSuggestions";
import {
  appendSearchTag,
  searchTagKey,
  syncHeaderCityTag,
} from "./heroSearchTags";
import { useSearchSuggestions } from "./useSearchSuggestions";

const defaultExpandedSection = (category: PropertyCategory): FilterSection =>
  category === "residential" || category === "pg-co-living" ? "budget" : "area";

export type HeroBannerInitialSelection = {
  initialCategory?: PropertyCategory;
  initialCity?: string;
  initialTransaction?: TransactionType;
};

export function useHeroBannerFilters({
  initialCategory: urlCategory,
  initialCity,
  initialTransaction = "buy",
}: HeroBannerInitialSelection = {}) {
  const initialCategory = urlCategory ?? "residential";
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const hasUrlSelection = useRef(urlCategory !== undefined);
  const hasUserSelection = useRef(urlCategory !== undefined);
  const [isHydrated, setIsHydrated] = useState(false);

  const [activeCategory, setActiveCategory] =
    useState<PropertyCategory>(initialCategory);
  const transactionOptions =
    activeCategory === "commercial"
      ? COMMERCIAL_TRANSACTION_OPTIONS
      : activeCategory === "plot-land"
        ? PLOT_LAND_TRANSACTION_OPTIONS
        : DEFAULT_TRANSACTION_OPTIONS;
  const [selectedTransaction, setSelectedTransaction] =
    useState<TransactionType>(initialTransaction);
  const transaction = transactionOptions.includes(selectedTransaction)
    ? selectedTransaction
    : "buy";
  const headerCity = useHeaderCity();
  const [searchText, setSearchText] = useState("");
  const [searchTags, setSearchTags] = useState<SearchTag[]>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<SimpleDropdown | null>(
    null,
  );
  const [expandedSection, setExpandedSection] = useState<FilterSection | null>(
    defaultExpandedSection(initialCategory),
  );

  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>(
    defaultPropertyTypes(initialCategory),
  );
  const [selectedBedrooms, setSelectedBedrooms] = useState<string[]>([]);
  const [selectedConstruction, setSelectedConstruction] = useState<string[]>([]);
  const [selectedSaleTypes, setSelectedSaleTypes] = useState<string[]>([]);
  const [selectedOccupancy, setSelectedOccupancy] = useState<string[]>([]);
  const [selectedGender, setSelectedGender] = useState<string[]>([]);

  const [budgetMin, setBudgetMin] = useState(DEFAULT_BUDGET.min);
  const [budgetMax, setBudgetMax] = useState(DEFAULT_BUDGET.max);
  const [pgBudgetMin, setPgBudgetMin] = useState(PG_BUDGET.min);
  const [pgBudgetMax, setPgBudgetMax] = useState(PG_BUDGET.max);
  const [areaMin, setAreaMin] = useState(AREA_RANGE.min);
  const [areaMax, setAreaMax] = useState(AREA_RANGE.max);

  const activeCategoryContent = CATEGORIES.find((c) => c.id === activeCategory);
  const heroTitle = activeCategoryContent?.title ?? DEFAULT_HERO_TITLE;
  const heroDescription =
    activeCategoryContent?.description ?? DEFAULT_HERO_DESCRIPTION;

  const hasPropertyChips =
    activeCategory !== "pg-co-living" && activeCategory !== "new-projects";

  const propertyTypeOptions = useMemo(() => {
    if (!hasPropertyChips) return [];
    return PROPERTY_TYPES[activeCategory as keyof typeof PROPERTY_TYPES] ?? [];
  }, [activeCategory, hasPropertyChips]);

  const filterSections = filterSectionsForCategory(activeCategory);

  const propertySelectorLabel = useMemo(() => {
    if (activeCategory === "pg-co-living") {
      return "Filters";
    }
    if (
      selectedPropertyTypes.length === 0 ||
      selectedPropertyTypes.length === propertyTypeOptions.length
    ) {
      return `All ${categoryPropertyLabel(activeCategory)}`;
    }
    if (selectedPropertyTypes.length === 1) {
      return selectedPropertyTypes[0];
    }
    return `${selectedPropertyTypes.length} types selected`;
  }, [activeCategory, propertyTypeOptions, selectedPropertyTypes]);

  const resetFiltersForCategory = useCallback((category: PropertyCategory) => {
    setSelectedPropertyTypes(defaultPropertyTypes(category));
    setSelectedBedrooms([]);
    setSelectedConstruction([]);
    setSelectedSaleTypes([]);
    setSelectedOccupancy([]);
    setSelectedGender([]);
    setBudgetMin(DEFAULT_BUDGET.min);
    setBudgetMax(DEFAULT_BUDGET.max);
    setPgBudgetMin(PG_BUDGET.min);
    setPgBudgetMax(PG_BUDGET.max);
    setAreaMin(AREA_RANGE.min);
    setAreaMax(AREA_RANGE.max);
    setExpandedSection(defaultExpandedSection(category));
  }, []);

  useEffect(() => {
    if (initialCity) storeCity(initialCity);
  }, [initialCity]);

  // Restore the saved category and property types once after mount (keeps SSR markup identical)
  useEffect(() => {
    const saved = readStoredHeroFilters();
    // Back navigation replays old props while the address bar holds the latest selection
    const propsPath =
      !hasUrlSelection.current || initialCategory === "new-projects"
        ? HOME_PATH
        : buildLandingUrl({
            category: initialCategory,
            cityName:
              initialCity && initialCity !== ALL_INDIA_LABEL ? initialCity : null,
            transaction: initialTransaction,
          });
    const useSaved = window.location.pathname !== propsPath;

    if (saved && (useSaved || saved.category === initialCategory)) {
      const category = useSaved ? saved.category : initialCategory;
      setActiveCategory(category);
      if (useSaved) setSelectedTransaction(saved.transaction);
      setSelectedPropertyTypes(saved.propertyTypes);
      setExpandedSection(defaultExpandedSection(category));
    }
    setIsHydrated(true);
    // Runs once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    storeHeroFilters({
      category: activeCategory,
      transaction,
      propertyTypes: selectedPropertyTypes,
    });
  }, [isHydrated, activeCategory, transaction, selectedPropertyTypes]);

  // The homepage keeps its url until the user changes the category, transaction or city
  useEffect(() => {
    const markCityChosen = () => {
      if (readStoredLocation()?.source === "manual") hasUserSelection.current = true;
    };
    window.addEventListener(CITY_CHANGE_EVENT, markCityChosen);
    return () => window.removeEventListener(CITY_CHANGE_EVENT, markCityChosen);
  }, []);

  useEffect(() => {
    if (activeCategory === "new-projects" || !hasUserSelection.current) return;
    const selection = {
      category: activeCategory,
      cityName: headerCity === ALL_INDIA_LABEL ? null : headerCity,
      transaction,
    };
    window.history.replaceState(
      window.history.state,
      "",
      buildLandingUrl(selection),
    );
    applyLandingDocumentMetadata(selection);
    window.dispatchEvent(new Event(LANDING_URL_CHANGE_EVENT));
  }, [activeCategory, headerCity, transaction]);

  // The city tag follows the header city, adjusted while rendering instead of in an effect
  const [syncedHeaderCity, setSyncedHeaderCity] = useState<string | null>(null);
  if (syncedHeaderCity !== headerCity) {
    setSyncedHeaderCity(headerCity);
    setSearchTags((prev) =>
      syncHeaderCityTag(prev, headerCity === ALL_INDIA_LABEL ? null : headerCity),
    );
  }

  const selectedCity =
    searchTags.find((tag) => tag.kind === "city")?.label ?? null;

  const { searchSuggestions, fetchedTags } = useSearchSuggestions(
    searchText,
    selectedCity,
  );

  const addSearchTag = useCallback((tag: SearchTag) => {
    setSearchTags((prev) => appendSearchTag(prev, tag));
    setSearchText("");
    setSearchError(null);
  }, []);

  const rejectSearchText = useCallback(() => {
    setSearchText("");
    setSearchError(SEARCH_ERROR_MESSAGE);
  }, []);

  const addTypedSearchTag = useCallback(() => {
    if (!searchText.trim()) return;
    const tag = resolveSearchTag(searchText, selectedCity, fetchedTags);
    if (tag) addSearchTag(tag);
    else if (searchTags.length > 0) setSearchText("");
    else rejectSearchText();
  }, [
    addSearchTag,
    fetchedTags,
    rejectSearchText,
    searchTags.length,
    searchText,
    selectedCity,
  ]);

  const removeSearchTag = useCallback((tag: SearchTag) => {
    setSearchTags((prev) =>
      prev.filter((item) => searchTagKey(item) !== searchTagKey(tag)),
    );
  }, []);

  const handleSearchTextChange = useCallback((value: string) => {
    setSearchText(value);
    setSearchError(null);
  }, []);

  const submitSearch = () => {
    const pendingTag = resolveSearchTag(searchText, selectedCity, fetchedTags);
    // Unmatched text is ignored when tags already give something to search
    if (searchText.trim() && !pendingTag && searchTags.length === 0) {
      rejectSearchText();
      return;
    }
    const tags = pendingTag ? appendSearchTag(searchTags, pendingTag) : searchTags;

    if (tags.length === 0) {
      setSearchError(SEARCH_ERROR_MESSAGE);
      return;
    }

    const criteria = buildHeroSearchCriteria({
      category: activeCategory,
      transaction,
      searchTags: tags,
      propertyTypeOptions,
      selectedPropertyTypes,
      selectedBedrooms,
      selectedConstruction,
      selectedSaleTypes,
      selectedOccupancy,
      selectedGender,
      budgetMin,
      budgetMax,
      pgBudgetMin,
      pgBudgetMax,
      areaMin,
      areaMax,
    });
    if (!criteria) return;

    setSearchTags(tags);
    setSearchText("");
    setOpenDropdown(null);
    void recordRecentSearch(criteria);
    router.push(buildSearchUrl(criteria));
  };

  const handleCategorySelect = (category: PropertyCategory) => {
    const meta = CATEGORIES.find((c) => c.id === category);
    if (meta?.navigatesAway) {
      router.push(NEW_PROJECTS_HREF);
      return;
    }
    hasUserSelection.current = true;
    setActiveCategory(category);
    resetFiltersForCategory(category);
    setOpenDropdown(null);
  };

  const setTransaction = (value: TransactionType) => {
    hasUserSelection.current = true;
    setSelectedTransaction(value);
  };

  const togglePropertyType = (type: string) => {
    setSelectedPropertyTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const toggleFromList = (
    value: string,
    setter: Dispatch<SetStateAction<string[]>>,
  ) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const closeDropdowns = useCallback(() => {
    setOpenDropdown(null);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        closeDropdowns();
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDropdowns();
    };
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [closeDropdowns]);

  const isPg = activeCategory === "pg-co-living";

  const filterSelectionState = {
    isPg,
    selectedBedrooms,
    selectedConstruction,
    selectedSaleTypes,
    selectedOccupancy,
    selectedGender,
    budgetMin,
    budgetMax,
    pgBudgetMin,
    pgBudgetMax,
    areaMin,
    areaMax,
  };

  return {
    panelRef,
    activeCategory,
    transaction,
    transactionOptions,
    setTransaction,
    searchText,
    handleSearchTextChange,
    searchTags,
    searchError,
    searchSuggestions,
    addSearchTag,
    addTypedSearchTag,
    removeSearchTag,
    submitSearch,
    openDropdown,
    setOpenDropdown,
    expandedSection,
    setExpandedSection,
    selectedPropertyTypes,
    selectedBedrooms,
    setSelectedBedrooms,
    selectedConstruction,
    setSelectedConstruction,
    selectedSaleTypes,
    setSelectedSaleTypes,
    selectedOccupancy,
    setSelectedOccupancy,
    selectedGender,
    setSelectedGender,
    budgetMin,
    setBudgetMin,
    budgetMax,
    setBudgetMax,
    pgBudgetMin,
    setPgBudgetMin,
    pgBudgetMax,
    setPgBudgetMax,
    areaMin,
    setAreaMin,
    areaMax,
    setAreaMax,
    heroTitle,
    heroDescription,
    hasPropertyChips,
    propertyTypeOptions,
    filterSections,
    propertySelectorLabel,
    handleCategorySelect,
    togglePropertyType,
    toggleFromList,
    isPg,
    filterSelectionState,
  };
}

export type HeroBannerFilters = ReturnType<typeof useHeroBannerFilters>;
