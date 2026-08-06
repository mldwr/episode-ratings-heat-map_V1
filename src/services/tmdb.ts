const TMDB_API_BASE = "https://api.themoviedb.org/3";
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY ?? "";
const TMDB_IS_BEARER = TMDB_API_KEY.startsWith("eyJ");

const MDBLIST_API_KEY = import.meta.env.VITE_MDBLIST_API_KEY ?? "";

type SearchResultApi = {
  id: number;
  name?: string;
  title?: string;
  first_air_date?: string | null;
  release_date?: string | null;
  backdrop_path?: string | null;
  profile_path?: string | null;
  known_for_department?: string | null;
  popularity?: number;
};

type SearchResponse = {
  results: SearchResultApi[];
};

type SeasonEpisode = {
  vote_average: number;
  vote_count: number;
  name: string;
  episode_number: number;
  still_path: string | null;
  overview?: string;
  air_date?: string | null;
  runtime?: number | null;
};

type SeasonResponse = {
  episodes?: SeasonEpisode[];
  air_date?: string | null;
};

type ShowResponse = {
  id: number;
  name: string;
  number_of_seasons: number;
  number_of_episodes: number;
  first_air_date?: string | null;
  last_air_date?: string | null;
  poster_path?: string | null;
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
  seasons?: {
    id: number;
    name: string;
    season_number: number;
    poster_path: string | null;
  }[];
  created_by?: {
    id: number;
    name: string;
    profile_path: string | null;
  }[];
};

type ExternalIdsResponse = {
  imdb_id?: string | null;
};

const headers: Record<string, string> = {
  "Content-Type": "application/json",
  ...(TMDB_IS_BEARER ? { Authorization: `Bearer ${TMDB_API_KEY}` } : {}),
};

const withApiKey = (url: string) => {
  if (TMDB_IS_BEARER) return url;
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}api_key=${TMDB_API_KEY}`;
};

const requestJson = async <T>(url: string) => {
  if (!TMDB_API_KEY) {
    throw new Error(
      "Missing TMDB API key. Set VITE_TMDB_API_KEY in your environment.",
    );
  }
  const response = await fetch(withApiKey(url), { headers });
  if (!response.ok) {
    const errorData = (await response.json().catch(() => null)) as {
      status_message?: string;
    } | null;
    const message = errorData?.status_message || response.statusText;
    throw new Error(`TMDB request failed (${response.status}): ${message}`);
  }
  return response.json() as Promise<T>;
};

export async function getExternalIds(
  id: number,
): Promise<ExternalIdsResponse> {
  return requestJson<ExternalIdsResponse>(
    `${TMDB_API_BASE}/tv/${id}/external_ids`,
  );
}

export async function getMdblistMetrics(
  imdbId: string | null | undefined,
): Promise<import("@/types/show").MdblistMetrics> {
  if (!MDBLIST_API_KEY || !imdbId) return {};

  try {
    const url = `https://api.mdblist.com/imdb/show/${encodeURIComponent(imdbId)}/?apikey=${encodeURIComponent(MDBLIST_API_KEY)}`;
    const response = await fetch(url);

    if (!response.ok) {
      console.error(
        `MDBList request failed for ${imdbId} with status: ${response.status}`,
      );
      return {};
    }

    const data = await response.json();

    return {
      imdb_id: data.ids?.imdb || data.imdbid,
    };
  } catch (error) {
    console.error(`Error fetching MDBList metrics for ${imdbId}:`, error);
    return {};
  }
}

import type {
  TvSearchResult,
  UnifiedSearchResult,
  TvShow,
} from "@/types/show";

export async function searchMedia(
  query: string,
): Promise<{ results: UnifiedSearchResult[] }> {
  const tvData = await requestJson<SearchResponse>(
    `${TMDB_API_BASE}/search/tv?query=${encodeURIComponent(query)}`,
  );

  const tvResults: TvSearchResult[] = tvData.results
    .filter((result) => {
      if (!result.first_air_date) return false;
      const year = new Date(result.first_air_date).getFullYear();
      return Number.isFinite(year);
    })
    .map((result) => ({
      type: "tv" as const,
      id: result.id,
      name: result.name || result.title || "",
      first_air_date: result.first_air_date ?? undefined,
      popularity: result.popularity,
    }));

  return { results: tvResults };
}

export async function getMostPopularShowId(): Promise<number | null> {
  const data = await requestJson<SearchResponse>(
    `${TMDB_API_BASE}/tv/popular`,
  );

  const popularShow = data.results.find((result) => {
    if (!result.first_air_date) return false;
    const year = new Date(result.first_air_date).getFullYear();
    return Number.isFinite(year);
  });

  return popularShow?.id ?? null;
}

export async function getShowFullDetails(id: number): Promise<TvShow> {
  const [show, externalIds] = await Promise.all([
    requestJson<ShowResponse>(`${TMDB_API_BASE}/tv/${id}`),
    getExternalIds(id).catch(() => ({}) as ExternalIdsResponse),
  ]);

  const seasonPromises = Array.from(
    { length: show.number_of_seasons },
    (_, i) =>
      requestJson<SeasonResponse>(`${TMDB_API_BASE}/tv/${id}/season/${i + 1}`),
  );

  const seasons = await Promise.all(seasonPromises);

  const episodes: {
    [key: string]: {
      rating: number;
      name: string;
      episode_number: number;
      vote_count: number;
      still_path: string | null;
      overview?: string;
      air_date?: string;
      runtime?: number | null;
    }[];
  } = {};

  seasons.forEach((season, index) => {
    if (season.episodes) {
      episodes[index + 1] = season.episodes.map((episode) => ({
        rating: episode.vote_average,
        name: episode.name,
        episode_number: episode.episode_number,
        vote_count: episode.vote_count,
        still_path: episode.still_path,
        overview: episode.overview,
        air_date: episode.air_date ?? undefined,
        runtime: episode.runtime,
      }));
    }
  });

  // Build a map from season number → season response air_date
  const seasonAirDates: Record<number, string | undefined> = {};
  seasons.forEach((season, index) => {
    seasonAirDates[index + 1] = season.air_date ?? undefined;
  });

  const seasonPosters = (show.seasons ?? [])
    .filter((season) => season.season_number >= 1)
    .sort((a, b) => a.season_number - b.season_number)
    .map((season) => {
      const seasonEpisodes = episodes[season.season_number] ?? [];
      const rated = seasonEpisodes.filter((ep) => ep.rating > 0);
      const rating =
        rated.length > 0
          ? rated.reduce((sum, ep) => sum + ep.rating, 0) / rated.length
          : undefined;
      return {
        season_number: season.season_number,
        name: season.name,
        poster_path: season.poster_path,
        rating,
        air_date: seasonAirDates[season.season_number],
      };
    });

  return {
    type: "tv",
    id: show.id,
    title: show.name,
    first_air_date: show.first_air_date ?? undefined,
    last_air_date: show.last_air_date ?? undefined,
    poster_path: show.poster_path ?? undefined,
    vote_average: show.vote_average,
    vote_count: show.vote_count,
    status: show.status,
    original_language: show.original_language,
    networks: show.networks,
    number_of_seasons: show.number_of_seasons,
    number_of_episodes: show.number_of_episodes,
    episodes,
    season_posters: seasonPosters,
    imdb_id: externalIds.imdb_id ?? undefined,
  };
}

