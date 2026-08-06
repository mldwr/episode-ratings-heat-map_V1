import { useState, useEffect, useRef } from "react";
import { X, ChevronDown, ChevronUp } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";
import { SearchResults } from "@/components/search-results";
import { searchMedia } from "@/services/tmdb";
import type { UnifiedSearchResult } from "@/types/show";

interface SearchInputProps {
  onSelectMedia: (
    id: string,
    type: "tv",
    firstAirDate?: string,
  ) => Promise<void>;
  onSearchStart?: () => void;
  onSearchEnd?: () => void;
  onError?: (message: string) => void;
}

export function SearchInput({
  onSelectMedia,
  onSearchStart,
  onSearchEnd,
  onError,
}: SearchInputProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<UnifiedSearchResult[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const debouncedSearch = useDebouncedCallback((query: string) => {
    if (query.length > 2) {
      setIsLoading(true);
      onSearchStart?.();

      searchMedia(query)
        .then((data) => {
          setSearchResults(data.results);
          setIsDropdownOpen(true);
        })
        .catch((error) => {
          setSearchResults([]);
          const message =
            error instanceof Error ? error.message : "Failed to search media.";
          onError?.(message);
        })
        .finally(() => {
          setIsLoading(false);
          onSearchEnd?.();
        });
    } else {
      setSearchResults([]);
      setIsDropdownOpen(false);
    }
  }, 300);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    debouncedSearch.cancel();
    searchInputRef.current?.focus();
  };

  return (
    <div className="relative w-full flex-1" ref={searchContainerRef}>
      <input
        ref={searchInputRef}
        type="text"
        value={searchQuery}
        onChange={(e) => {
          const nextValue = e.target.value;
          setSearchQuery(nextValue);
          if (nextValue.length > 2) {
            setIsDropdownOpen(true);
          }
          debouncedSearch(nextValue);
        }}
        onClick={() => {
          if (searchResults.length > 0 || isLoading) {
            setIsDropdownOpen(true);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            clearSearch();
          }
        }}
        placeholder="Search for a TV show..."
        aria-label="Search for a TV show..."
        className="w-full pl-3 pr-20 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-black"
      />
      <div className="absolute inset-y-0 right-0 flex items-center pr-2">
        {searchQuery && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            title="Clear search"
            className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mr-1"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          aria-label={
            isDropdownOpen ? "Close search results" : "Open search results"
          }
          title={isDropdownOpen ? "Close results" : "Open results"}
          className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {isDropdownOpen ? (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          )}
        </button>
      </div>
      {isDropdownOpen && (
        <SearchResults
          results={searchResults}
          isLoading={isLoading}
          onSelect={async (result) => {
            setIsDropdownOpen(false);
            await onSelectMedia(
              result.id.toString(),
              result.type,
              result.first_air_date,
            );
          }}
        />
      )}
    </div>
  );
}