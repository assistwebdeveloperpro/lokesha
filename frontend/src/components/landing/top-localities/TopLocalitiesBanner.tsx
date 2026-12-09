"use client";

import { MapPin, Search } from "lucide-react";
import { useMemo, useState, type SubmitEvent } from "react";
import { getSearchSuggestions } from "@/components/landing/home/hero-banner/heroSearchSuggestions";
import { getLocalitiesBannerImage } from "./topLocalitiesBanner.shared";

type TopLocalitiesBannerProps = {
  city: string;
  onSearch: (locality: string) => void;
};

const LISTBOX_ID = "top-localities-suggestions";

export function TopLocalitiesBanner({ city, onSearch }: TopLocalitiesBannerProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const suggestions = useMemo(
    () => getSearchSuggestions(query, city).localities,
    [query, city],
  );
  const showSuggestions = isFocused && suggestions.length > 0;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const locality = query.trim();
    if (locality) onSearch(locality);
  };

  const handleSelect = (locality: string) => {
    setQuery(locality);
    setIsFocused(false);
    onSearch(locality);
  };

  return (
    <section
      className="relative z-10 flex min-h-72 w-full flex-col items-center justify-center bg-cover bg-position-[center_75%] bg-no-repeat px-3 py-12 sm:min-h-96 sm:px-6"
      style={{ backgroundImage: `url(${getLocalitiesBannerImage(city)})` }}
    >
      <div className="absolute inset-0 bg-slate-900/40" aria-hidden />
      <div className="relative w-full max-w-2xl text-center">
        <h1 className="font-display text-2xl font-bold text-white drop-shadow-md sm:text-4xl">
          Explore Localities
        </h1>
        <form
          onSubmit={handleSubmit}
          role="search"
          className="relative mt-5 flex items-center gap-2 rounded-full bg-white p-1.5 shadow-lg"
        >
          <Search className="ml-3 h-5 w-5 shrink-0 text-slate-400" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={(event) => event.key === "Escape" && setIsFocused(false)}
            placeholder={`Search localities in ${city}`}
            aria-label={`Search localities in ${city}`}
            aria-expanded={showSuggestions}
            aria-controls={LISTBOX_ID}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-linear-to-r-navy-blue px-5 py-2 text-sm font-semibold text-white transition hover:opacity-95"
          >
            Search
          </button>

          {showSuggestions && (
            <ul
              id={LISTBOX_ID}
              role="listbox"
              className="absolute left-0 top-full z-20 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white py-2 text-left shadow-xl"
            >
              {suggestions.map((tag) => (
                <li key={tag.label} role="option" aria-selected={false}>
                  <button
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => handleSelect(tag.label)}
                    className="flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-left text-sm font-medium text-slate-700 hover:bg-sky-50"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-sky-600" aria-hidden />
                    {tag.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </form>
      </div>
    </section>
  );
}
