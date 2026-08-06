import type { UnifiedMedia } from "@/types/show";

interface ShowPosterProps {
  show: UnifiedMedia | null;
}

export function ShowPoster({ show }: ShowPosterProps) {
  if (!show || !show.poster_path) return null;

  const posterUrl = `https://image.tmdb.org/t/p/w500${show.poster_path}`;

  return (
    <div className="shrink-0 flex justify-start w-full">
      <img
        src={posterUrl}
        alt={`${show.title} Poster`}
        className="rounded-lg shadow-lg w-full h-auto object-cover"
      />
    </div>
  );
}