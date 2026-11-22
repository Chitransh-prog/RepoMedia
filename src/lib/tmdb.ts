import { MediaDetail, MediaItem, MediaType } from "@/types/media";

const BASE_URL = "https://api.tmdb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";

async function tmdbFetch(path: string, params: Record<string, string> = {}) {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error("TMDB_API_KEY environment variable is missing.");
  }

  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("language", "en-US");
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) {
    console.log("TMDB REQUEST FAILED:", res.status, path);
    throw new Error(`TMDB request failed: ${res.status} for ${path}`);
  }
  return res.json();
}

interface TMDBRawItem {
  id: number;
  media_type?: string;
  title?: string;
  name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
  genres?: { id: number; name: string }[];
  runtime?: number;
  number_of_seasons?: number;
}

interface TMDBVideo {
  site: string;
  type: string;
  key: string;
  name: string;
}

interface TMDBCastMember {
  name: string;
  character: string;
  profile_path?: string | null;
}

// For secondary data (credits/videos/providers) — a missing/404 result
// here shouldn't take down the whole page, so we fall back to null.
async function tmdbFetchSafe(path: string, params: Record<string, string> = {}) {
  try {
    return await tmdbFetch(path, params);
  } catch {
    console.log("Non-critical TMDB call failed, continuing:", path);
    return null;
  }
}

export function posterUrl(path: string | null, size: "w342" | "w500" = "w342") {
  return path ? `${IMG_BASE}/${size}${path}` : "/Logo.png";
}

export function backdropUrl(path: string | null) {
  return path ? `${IMG_BASE}/w1280${path}` : null;
}

function normalize(item: TMDBRawItem, type: MediaType): MediaItem {
  return {
    id: item.id,
    type,
    title: item.title ?? item.name ?? "Untitled",
    overview: item.overview ?? "",
    posterPath: item.poster_path ?? null,
    backdropPath: item.backdrop_path ?? null,
    rating: typeof item.vote_average === "number" ? item.vote_average : 0,
    releaseDate: item.release_date ?? item.first_air_date ?? "",
  };
}

export async function getTrending(): Promise<MediaItem[]> {
  try {
    const data = await tmdbFetch("/trending/all/week");
    return (data.results || [])
      .filter((r: TMDBRawItem) => r.media_type === "movie" || r.media_type === "tv")
      .map((r: TMDBRawItem) => normalize(r, r.media_type as MediaType));
  } catch (err) {
    console.error("TMDB getTrending failed:", err);
    return [];
  }
}

export async function searchMulti(query: string): Promise<MediaItem[]> {
  try {
    const data = await tmdbFetch("/search/multi", { query });
    return (data.results || [])
      .filter((r: TMDBRawItem) => r.media_type === "movie" || r.media_type === "tv")
      .map((r: TMDBRawItem) => normalize(r, r.media_type as MediaType));
  } catch (err) {
    console.error("TMDB searchMulti failed:", err);
    return [];
  }
}
export interface GenreOption {
  name: string;
  movieId?: number;
  tvId?: number;
}

export async function getGenres(type: MediaType): Promise<{ id: number; name: string }[]> {
  try {
    const data = await tmdbFetch(`/genre/${type}/list`);
    return data.genres || [];
  } catch (err) {
    console.error(`TMDB getGenres(${type}) failed:`, err);
    return [];
  }
}

export async function getMergedGenres(): Promise<GenreOption[]> {
  try {
    const [movieGenres, tvGenres] = await Promise.all([getGenres("movie"), getGenres("tv")]);
    const map = new Map<string, GenreOption>();
    movieGenres.forEach((g) => map.set(g.name, { name: g.name, movieId: g.id }));
    tvGenres.forEach((g) => {
      const existing = map.get(g.name);
      if (existing) existing.tvId = g.id;
      else map.set(g.name, { name: g.name, tvId: g.id });
    });
    return Array.from(map.values());
  } catch (err) {
    console.error("TMDB getMergedGenres failed:", err);
    return [];
  }
}

export async function discoverByGenre(type: MediaType, genreIds: number[]): Promise<MediaItem[]> {
  if (!genreIds.length) return [];
  const data = await tmdbFetch(`/discover/${type}`, {
    with_genres: genreIds.join("|"),
    sort_by: "popularity.desc",
  });
  return (data.results || []).map((r: TMDBRawItem) => normalize(r, type));
}

export async function getDetail(type: MediaType, id: string): Promise<MediaDetail> {
  // Core call — if this fails, the title genuinely doesn't exist for this type/id.
  const detail: TMDBRawItem = await tmdbFetch(`/${type}/${id}`);

  // Secondary calls — allowed to fail individually without breaking the page.
  const [credits, videos, providers] = await Promise.all([
    tmdbFetchSafe(`/${type}/${id}/credits`),
    tmdbFetchSafe(`/${type}/${id}/videos`),
    tmdbFetchSafe(`/${type}/${id}/watch/providers`),
  ]);

  const trailer =
    videos?.results?.find((v: TMDBVideo) => v.site === "YouTube" && v.type === "Trailer") ??
    videos?.results?.find((v: TMDBVideo) => v.site === "YouTube") ??
    null;

  const region = providers?.results?.US ?? providers?.results?.IN ?? null;

  return {
    ...normalize(detail, type),
    genres: detail.genres?.map((g) => g.name) ?? [],
    runtime: detail.runtime,
    numberOfSeasons: detail.number_of_seasons,
    cast:
      credits?.cast?.slice(0, 8).map((c: TMDBCastMember) => ({
        name: c.name,
        character: c.character,
        profilePath: c.profile_path ?? null,
      })) ?? [],
    trailer: trailer
      ? { key: trailer.key, name: trailer.name, site: trailer.site, type: trailer.type }
      : null,
    watchProviders: region
      ? {
          link: region.link ?? null,
          flatrate: region.flatrate ?? [],
          rent: region.rent ?? [],
          buy: region.buy ?? [],
        }
      : null,
  };
}