export interface Episode {
  rating: number;
  name: string;
  episode_number: number;
  vote_count: number;
  still_path: string | null;
  overview?: string;
  air_date?: string;
  runtime?: number | null;
}

export interface CrewMember {
  id: number;
  name: string;
  profile_path: string | null;
  department?: string;
  job?: string;
  popularity?: number;
  known_for_department?: string;
  roles?: { character: string; episode_count: number }[];
  jobs?: { job: string; episode_count: number }[];
  total_episode_count?: number;
  character?: string;
  order?: number;
}

export interface SeasonPoster {
  season_number: number;
  name: string;
  poster_path: string | null;
  rating?: number;
  air_date?: string;
}

export interface TvShow {
  type: "tv";
  id: number;
  title: string;
  poster_path?: string;
  first_air_date?: string;
  last_air_date?: string;
  vote_average: number;
  vote_count: number;
  status: string;
  original_language: string;
  networks: {
    name: string;
    id: number;
    logo_path: string | null;
    origin_country: string;
  }[];
  number_of_seasons: number;
  number_of_episodes: number;
  episodes: {
    [key: string]: Episode[];
  };
  season_posters?: SeasonPoster[];
  imdb_id?: string;
}

export type UnifiedMedia = TvShow;

export interface TvSearchResult {
  type: "tv";
  id: number;
  name: string;
  first_air_date?: string;
  popularity?: number;
}

export type UnifiedSearchResult = TvSearchResult;

/** @deprecated Use UnifiedSearchResult instead. Preserving for backward compatibility if needed temporarily. */
export interface SearchResult {
  id: number;
  name: string;
}

export interface Recommendation {
  id: number;
  name: string;
  title?: string;
  poster_path?: string | null;
  vote_average: number;
  first_air_date?: string | null;
  release_date?: string | null;
  /** Used for person recommendations: the TMDB `known_for_department` value (e.g. "Acting", "Directing"). */
  subtitle?: string;
  /** Present on discovery results where the type varies per item (e.g. trending mixed media). */
  media_type?: "tv";
  /** TMDB lifetime popularity score; used for sorting/merging discovery rows. */
  popularity?: number;
  vote_count?: number;
}

export interface MdblistMetrics {
  imdb_id?: string;
}
