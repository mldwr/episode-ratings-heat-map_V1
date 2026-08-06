import { Star } from "lucide-react";
import type { UnifiedMedia } from "@/types/show";

interface RatingsSectionProps {
  show: UnifiedMedia | null;
}

export function RatingsSection({ show }: RatingsSectionProps) {
  if (!show) return null;

  // Only compute ratings for tv type
  if (show.type !== "tv") return null;

  const voteAverage = show.vote_average ?? 0;
  const voteCount = show.vote_count ?? 0;

  const tmdbUrl = show.id ? `https://www.themoviedb.org/tv/${show.id}` : undefined;

  return (
    <section className="space-y-2 w-full">
      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Ratings</h3>
      <div className="flex flex-wrap gap-3 items-center">
        {voteAverage > 0 && (
          <a
            href={tmdbUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="TMDB Rating"
            className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded-md border border-gray-100 transition-opacity hover:opacity-80"
          >
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            <span className="font-bold text-sm text-black">
              {voteAverage.toFixed(1)}
            </span>
            <span className="text-[10px] text-gray-500 font-medium">/ 10</span>
            <span className="text-gray-400 text-[10px]">
              ({voteCount.toLocaleString()})
            </span>
          </a>
        )}
      </div>
    </section>
  );
}