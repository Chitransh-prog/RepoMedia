import { NextRequest, NextResponse } from "next/server";
import { getMergedGenres, discoverByGenre, searchMulti } from "@/lib/tmdb";
import { interpretPreference, InterpretedPreference } from "@/lib/ai";
import { MediaItem, MediaType } from "@/types/media";

const MOVIE_TO_TV_GENRES: Record<string, string> = {
  Action: "Action & Adventure",
  Adventure: "Action & Adventure",
  "Science Fiction": "Sci-Fi & Fantasy",
  Fantasy: "Sci-Fi & Fantasy",
  War: "War & Politics",
  Thriller: "Mystery",
  Horror: "Mystery",
  Romance: "Drama",
};

const TV_TO_MOVIE_GENRES: Record<string, string> = {
  "Action & Adventure": "Action",
  "Sci-Fi & Fantasy": "Science Fiction",
  "War & Politics": "War",
};

export async function POST(req: NextRequest) {
  const { query, mode, explicitMode } = await req.json();

  if (!query || !query.trim()) {
    return NextResponse.json({ results: [], interpreted: null });
  }

  const merged = await getMergedGenres();
  const genreNames = merged.map((g) => g.name);

  let interpreted: InterpretedPreference;
  try {
    interpreted = await interpretPreference(query, genreNames);
  } catch (err) {
    console.log("AI interpret failed, falling back to plain search:", err);
    interpreted = { genres: [], type: "both", mood: query };
  }

  // Respect explicit user filter mode ("both" | "movie" | "tv"); otherwise use AI guess
  const effectiveType: "movie" | "tv" | "both" =
    explicitMode && (mode === "both" || mode === "movie" || mode === "tv")
      ? mode
      : mode === "movie" || mode === "tv"
        ? mode
        : interpreted.type;

  const wantMovies = effectiveType !== "tv";
  const wantTv = effectiveType !== "movie";

  let movieIds = merged
    .filter((g) => interpreted.genres.includes(g.name) && g.movieId)
    .map((g) => g.movieId!);

  if (wantMovies && !movieIds.length) {
    const mappedNames = interpreted.genres.map((g) => TV_TO_MOVIE_GENRES[g] ?? g);
    movieIds = merged
      .filter((g) => mappedNames.includes(g.name) && g.movieId)
      .map((g) => g.movieId!);
  }

  let tvIds = merged
    .filter((g) => interpreted.genres.includes(g.name) && g.tvId)
    .map((g) => g.tvId!);

  if (wantTv && !tvIds.length) {
    const mappedNames = interpreted.genres.map((g) => MOVIE_TO_TV_GENRES[g] ?? g);
    tvIds = merged
      .filter((g) => mappedNames.includes(g.name) && g.tvId)
      .map((g) => g.tvId!);
  }

  const [movies, shows] = await Promise.all([
    wantMovies && movieIds.length ? discoverByGenre("movie" as MediaType, movieIds) : Promise.resolve([]),
    wantTv && tvIds.length ? discoverByGenre("tv" as MediaType, tvIds) : Promise.resolve([]),
  ]);

  let results: MediaItem[] = [];
  const max = Math.max(movies.length, shows.length);
  for (let i = 0; i < max; i++) {
    if (movies[i]) results.push(movies[i]);
    if (shows[i]) results.push(shows[i]);
  }

  // Fallback: if genre discovery returned nothing, run plain keyword search
  if (!results.length) {
    results = await searchMulti(query);
  }

  // Strictly enforce selected media type filter across all code paths
  if (effectiveType !== "both") {
    results = results.filter((item) => item.type === effectiveType);
  }

  return NextResponse.json({
    results: results.slice(0, 20),
    interpreted: { ...interpreted, type: effectiveType },
  });
}
