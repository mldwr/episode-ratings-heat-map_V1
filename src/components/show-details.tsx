import {
  Calendar,
  Tv,
  Layers,
  Languages,
  Radio,
} from "lucide-react";
import type { UnifiedMedia } from "@/types/show";

interface ShowDetailsProps {
  show: UnifiedMedia | null;
}

export function ShowDetails({ show }: ShowDetailsProps) {
  if (!show) return null;

  let startYear: number | string = "?";
  let endYear: number | string = "";
  let isOngoing = false;
  let years = "";

  startYear = show.first_air_date
    ? new Date(show.first_air_date).getFullYear()
    : "?";
  isOngoing =
    show.status === "Returning Series" ||
    show.status === "In Production" ||
    show.status === "Planned";
  endYear = isOngoing
    ? "Present"
    : show.last_air_date
      ? new Date(show.last_air_date).getFullYear()
      : "";
  years =
    !endYear || startYear === endYear
      ? String(startYear)
      : `${startYear} - ${endYear}`;

  return (
    <div className="space-y-6 mt-4">

      {/* Metadata & Technical Details */}
      <section className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Information</h3>
        <div className="flex flex-wrap gap-y-3 gap-x-6 text-sm">
          {years && (
            <div className="flex items-center gap-2" title="Aired Years">
              <Calendar className="w-4 h-4 text-gray-400" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase leading-none mb-0.5">Years</span>
                <span className="text-gray-700 font-medium leading-none">{years}</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2" title="Original Language">
            <Languages className="w-4 h-4 text-gray-400" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase leading-none mb-0.5">Language</span>
              <span className="text-gray-700 font-medium leading-none uppercase">{show.original_language}</span>
            </div>
          </div>

          {show.networks.length > 0 && (
            <div className="flex items-center gap-2" title="Network">
              <Radio className="w-4 h-4 text-gray-400" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase leading-none mb-0.5">Network</span>
                <span className="text-gray-700 font-medium leading-none">{show.networks.map((n) => n.name).join(", ")}</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2" title="Seasons & Episodes">
            <Layers className="w-4 h-4 text-gray-400" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase leading-none mb-0.5">Format</span>
              <span className="text-gray-700 font-medium leading-none">
                {show.number_of_seasons} Seasons <span className="text-gray-300 mx-1">•</span> {show.number_of_episodes} Episodes
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2" title="Status">
            <Tv className="w-4 h-4 text-gray-400" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase leading-none mb-0.5">Status</span>
              <span className="text-gray-700 font-medium leading-none">{show.status}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}