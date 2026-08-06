import type { UnifiedMedia } from "@/types/show";
import { cn } from "@/lib/utils";

interface ShowHeaderProps {
  show: UnifiedMedia | null;
  className?: string;
}

const getShowYear = (firstAirDate?: string) => {
  if (!firstAirDate) return undefined;
  const year = new Date(firstAirDate).getFullYear();
  return Number.isNaN(year) ? undefined : year;
};

const formatShowTitle = (name: string, firstAirDate?: string) => {
  const year = getShowYear(firstAirDate);
  return year ? `${name} (${year})` : name;
};

export function ShowHeader({ show, className }: ShowHeaderProps) {
  if (!show) return null;

  return (
    <div
      className={cn(
        "flex items-center gap-2 justify-start flex-wrap min-w-0",
        className,
      )}
    >
      <h2 className="text-lg sm:text-2xl font-bold leading-tight">
        <a
          href={`https://www.themoviedb.org/tv/${show.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-600 transition-colors duration-200 wrap-break-word"
        >
          {formatShowTitle(
            show.title,
            show.first_air_date,
          )}
        </a>
      </h2>
      <img
        src="/tmdb-logo.svg"
        alt="TMDB logo"
        className="h-3 sm:h-4 shrink-0 opacity-80"
        title="Data provided by The Movie Database (TMDB)"
      />
    </div>
  );
}