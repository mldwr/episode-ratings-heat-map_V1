import { Tv } from "lucide-react";
import type { UnifiedSearchResult } from "@/types/show";

interface SearchResultsProps {
  results: UnifiedSearchResult[];
  isLoading: boolean;
  onSelect: (show: UnifiedSearchResult) => void;
}

export function SearchResults({
  results,
  isLoading,
  onSelect,
}: SearchResultsProps) {
  if (!results.length && !isLoading) return null;

  return (
    <div className="absolute z-50 mt-1 w-full bg-white text-black rounded-md shadow-lg border">
      {isLoading ? (
        <div className="p-4 text-sm text-gray-500">Loading...</div>
      ) : (
        <ul className="max-h-60 overflow-auto py-2">
          {results.map((result) => (
            <li key={result.id}>
              <button
                onClick={() => onSelect(result)}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none flex items-center gap-2"
              >
                <Tv className="w-4 h-4 text-gray-500 shrink-0" />
                <div className="text-sm font-medium flex-1 truncate">
                  {result.name}
                  {result.first_air_date && (
                    <span className="text-xs text-gray-500 ml-1">
                      ({new Date(result.first_air_date).getFullYear()})
                    </span>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}