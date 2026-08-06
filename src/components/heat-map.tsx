import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipPortal,
} from "@/components/ui/tooltip";
import type { Episode, UnifiedMedia } from "@/types/show";
import {
  getRatingColor,
  getRatingTextColor,
  getRatingBorderColor,
} from "@/utils/colors";

interface EpisodeTooltipProps {
  seasonNumber: number;
  episodeNumber: number;
  episode: Episode;
  episodeUrl: string;
  children: React.ReactNode;
}

function EpisodeTooltip({
  seasonNumber,
  episodeNumber,
  episode,
  episodeUrl,
  children,
}: EpisodeTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          href={episodeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-10 h-10 shrink-0 flex items-center justify-center border border-white rounded-md transition-transform duration-150 ease-out hover:scale-110 hover:shadow-md hover:z-10 ${
            episode.rating > 0
              ? getRatingColor(episode.rating)
              : "bg-gray-200"
          } ${
            episode.rating > 0
              ? getRatingTextColor(episode.rating)
              : "text-gray-700"
          } text-sm`}
        >
          {children}
        </a>
      </TooltipTrigger>
      <TooltipPortal>
        <TooltipContent>
          <div className="flex flex-col gap-1 px-1 py-0.5">
            <p className="font-semibold">
              {episode.name || `Episode ${episodeNumber}`}
            </p>
            <p className="text-[11px] opacity-80">
              {`S${seasonNumber} · E${episodeNumber}`}
              {episode.rating > 0 && ` · ★ ${episode.rating.toFixed(1)}`}
            </p>
          </div>
        </TooltipContent>
      </TooltipPortal>
    </Tooltip>
  );
}

interface HeatMapProps {
  errorMessage: string | null;
  isLoading: boolean;
  selectedShow: UnifiedMedia | null;
  isFlipped: boolean;
}

const getMaxEpisodes = (episodes: { [key: string]: Episode[] } | undefined) => {
  if (!episodes) return 0;
  return Math.max(...Object.values(episodes).map((season) => season.length), 0);
};

const transposeEpisodes = (episodes: { [key: string]: Episode[] }) => {
  const seasons = Object.keys(episodes);
  const maxEpisodes = getMaxEpisodes(episodes);
  const transposed: { [key: string]: Array<Episode | undefined> } = {};

  for (let i = 0; i < maxEpisodes; i++) {
    transposed[`Episode ${i + 1}`] = seasons.map(
      (season) => episodes[season]?.[i],
    );
  }

  return transposed;
};

const calculateSquareSize = () => {
  return 10;
};

export function HeatMap({
  errorMessage,
  isLoading,
  selectedShow,
  isFlipped,
}: HeatMapProps) {
  const renderGrid = (
    episodes: { [key: string]: Episode[] } | undefined,
    showId: number,
  ) => {
    if (!episodes) return null;

    const calculateRowAverage = (
      rowEpisodes: Array<Episode | undefined> | undefined,
    ) => {
      if (!rowEpisodes) return 0;
      const validEpisodes = rowEpisodes.filter(
        (ep): ep is Episode => !!ep && ep.rating > 0,
      );
      if (validEpisodes.length === 0) return 0;
      const sum = validEpisodes.reduce((acc, ep) => acc + ep.rating, 0);
      return sum / validEpisodes.length;
    };

    const calculateColumnAverage = (
      data: { [key: string]: Array<Episode | undefined> },
      columnIndex: number,
    ) => {
      const columnValues = Object.values(data).map((row) => row[columnIndex]);
      const validEpisodes = columnValues.filter(
        (ep): ep is Episode => !!ep && ep.rating > 0,
      );
      if (validEpisodes.length === 0) return 0;
      const sum = validEpisodes.reduce((acc, ep) => acc + ep.rating, 0);
      return sum / validEpisodes.length;
    };

    const data = isFlipped ? transposeEpisodes(episodes) : episodes;
    const rowLabels = Object.keys(data);
    const columnLabels = isFlipped
      ? Object.keys(episodes)
      : Array.from({ length: getMaxEpisodes(episodes) }, (_, i) => `${i + 1}`);

    const squareSize = calculateSquareSize();
    const fontSize = "text-sm";

    return (
      <div className="relative overflow-x-auto p-4">
        <div className="flex flex-col w-fit">
          <div className="flex h-10 items-end mb-2">
            <div className="w-20 shrink-0"></div>
            <div className="grow text-center text-lg font-semibold">
              {isFlipped ? "Season" : "Episode"}
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-10 shrink-0 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="transform -rotate-90 origin-center whitespace-nowrap text-lg font-semibold">
                  {isFlipped ? "Episode" : "Season"}
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex">
                <div className="w-10 shrink-0 relative"></div>
                {columnLabels.map((label) => (
                  <div
                    key={label}
                    className={`w-${squareSize} h-${squareSize} shrink-0 flex items-center justify-center ${fontSize} font-medium px-1`}
                  >
                    {label}
                  </div>
                ))}
                {!isFlipped && (
                  <div
                    className={`w-${squareSize} h-${squareSize} shrink-0 flex items-center justify-center ${fontSize} font-bold px-1 ml-2 text-gray-400`}
                  >
                    AVG.
                  </div>
                )}
              </div>
              {rowLabels.map((rowLabel) => (
                <div key={rowLabel} className="flex">
                  <div
                    className={`w-10 shrink-0 h-${squareSize} flex items-center justify-end pr-2 ${fontSize} font-medium`}
                  >
                    {isFlipped ? rowLabel.split(" ")[1] : rowLabel}
                  </div>
                  {columnLabels.map((columnLabel, i) => {
                    const episode = data[rowLabel]?.[i];
                    const hasRating = episode !== undefined;
                    const seasonNumber = isFlipped
                      ? Number(columnLabel)
                      : Number(rowLabel);
                    const episodeNumber = isFlipped
                      ? Number(rowLabel.split(" ")[1])
                      : Number(columnLabel);
                    const episodeUrl = `https://www.themoviedb.org/tv/${showId}/season/${seasonNumber}/episode/${episodeNumber}`;
                    return hasRating ? (
                      <EpisodeTooltip
                        key={i}
                        seasonNumber={seasonNumber}
                        episodeNumber={episodeNumber}
                        episode={episode}
                        episodeUrl={episodeUrl}
                      >
                        {episode.rating.toFixed(1)}
                      </EpisodeTooltip>
                    ) : (
                      <div
                        key={i}
                        className={`w-${squareSize} h-${squareSize} shrink-0 flex items-center justify-center border border-white bg-white rounded-md ${fontSize}`}
                      />
                    );
                  })}
                  {!isFlipped && (
                    <div
                      className={`w-${squareSize} h-${squareSize} shrink-0 flex flex-col items-center justify-center ml-2 border border-white ${fontSize}`}
                    >
                      {(() => {
                        const avg = calculateRowAverage(data[rowLabel]);
                        const borderClass =
                          avg > 0
                            ? getRatingBorderColor(avg)
                            : "border-gray-200";
                        const borderSize =
                          squareSize >= 8 ? "border-b-4" : "border-b-2";

                        return (
                          <div
                            className={`w-full flex items-center justify-center font-bold text-gray-900 ${borderSize} ${borderClass} rounded-sm`}
                          >
                            {avg > 0 ? avg.toFixed(1) : "-"}
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              ))}
              {isFlipped && (
                <div className="flex mt-2">
                  <div
                    className={`w-10 shrink-0 flex items-center justify-end pr-2 ${fontSize} font-bold text-gray-400`}
                  >
                    AVG.
                  </div>
                  {columnLabels.map((_, i) => (
                    <div
                      key={i}
                      className={`w-${squareSize} h-${squareSize} shrink-0 flex flex-col items-center justify-center ${fontSize} px-0.5`}
                    >
                      {(() => {
                        const avg = calculateColumnAverage(data, i);
                        const borderClass =
                          avg > 0
                            ? getRatingBorderColor(avg)
                            : "border-gray-200";
                        const borderSize =
                          squareSize >= 8 ? "border-b-4" : "border-b-2";

                        return (
                          <div
                            className={`w-full flex items-center justify-center font-bold text-gray-900 ${borderSize} ${borderClass} rounded-sm`}
                          >
                            {avg > 0 ? avg.toFixed(1) : "-"}
                          </div>
                        );
                      })()}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="">
      <div className="grow flex flex-col justify-center overflow-x-auto">
        {errorMessage ? (
          <div className="text-center py-10 text-red-600">{errorMessage}</div>
        ) : isLoading ? (
          <div className="text-center py-10">Loading...</div>
        ) : selectedShow &&
          selectedShow.type === "tv" &&
          selectedShow.episodes ? (
          <div className="space-y-4">
            {renderGrid(selectedShow.episodes, selectedShow.id)}
          </div>
        ) : (
          <div className="text-center py-10">
            No show selected, or no ratings available. Please search for media.
          </div>
        )}
      </div>
    </div>
  );
}
