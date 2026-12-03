"use client";
import { useEffect, useState } from "react";
import { SlidersHorizontal, Check, Heart, Sparkles, X } from "lucide-react";
import MovieGrid from "./MovieGrid";
import { MediaItem } from "@/types/media";

const STORAGE_KEY = "repomedia_preferred_genres";

interface GenreOption {
  name: string;
  movieId?: number;
  tvId?: number;
}

export default function ForYou() {
  const [allGenres, setAllGenres] = useState<GenreOption[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [results, setResults] = useState<MediaItem[]>([]);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fetchingRecs, setFetchingRecs] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const res = await fetch("/api/genres");
        const data = await res.json();
        setAllGenres(data.genres || []);

        const saved = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
        if (saved) {
          try {
            const parsed: string[] = JSON.parse(saved);
            setSelected(parsed);
            if (parsed.length > 0) {
              await fetchRecommendations(parsed);
            } else {
              setEditing(true);
            }
          } catch {
            setEditing(true);
          }
        } else {
          setEditing(true);
        }
      } catch (err) {
        console.error("Failed to load genres:", err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  async function fetchRecommendations(genres: string[]) {
    if (!genres.length) {
      setResults([]);
      return;
    }
    setFetchingRecs(true);
    try {
      const res = await fetch(`/api/recommendations?genres=${encodeURIComponent(genres.join(","))}`);
      const data = await res.json();
      setResults(data.results ?? []);
    } catch (err) {
      console.error("Failed to fetch recommendations:", err);
      setResults([]);
    } finally {
      setFetchingRecs(false);
    }
  }

  function toggleGenre(name: string) {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((g) => g !== name) : [...prev, name]
    );
  }

  async function savePreferences() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
    setEditing(false);
    await fetchRecommendations(selected);
  }

  function clearPreferences() {
    setSelected([]);
    localStorage.removeItem(STORAGE_KEY);
    setResults([]);
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4 rounded-3xl border border-white/5 bg-zinc-900/40 p-6">
        <div className="h-6 w-48 rounded bg-zinc-800 animate-pulse" />
        <div className="h-4 w-96 rounded bg-zinc-800/60 animate-pulse" />
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur-xl sm:p-8">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-400 border border-rose-500/20">
            <Heart size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Tailored For You
              </h2>
              {selected.length > 0 && (
                <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs font-semibold text-zinc-400">
                  {selected.length} genre{selected.length === 1 ? "" : "s"}
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-400 sm:text-sm">
              Discover titles automatically matched to your favorite genres.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {editing && selected.length > 0 && (
            <button
              type="button"
              onClick={clearPreferences}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200"
            >
              <X size={13} />
              Clear
            </button>
          )}

          <button
            type="button"
            onClick={() => setEditing((e) => !e)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-800/80 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-700 active:scale-95"
          >
            <SlidersHorizontal size={13} />
            {editing ? "Cancel" : selected.length ? "Edit Preferences" : "Customize Genres"}
          </button>
        </div>
      </div>

      {/* Preferences Selection Panel */}
      {editing && (
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-zinc-950/70 p-5 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Select your preferred genres:
            </span>
            <span className="text-xs text-zinc-500">
              {selected.length} selected
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {allGenres.map((g) => {
              const active = selected.includes(g.name);
              return (
                <button
                  key={g.name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleGenre(g.name)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all active:scale-95 ${
                    active
                      ? "border border-rose-500 bg-rose-600 text-white shadow-md shadow-rose-950/40"
                      : "border border-white/10 bg-zinc-900/90 text-zinc-300 hover:border-white/25 hover:bg-zinc-800"
                  }`}
                >
                  {active && <Check size={12} className="stroke-[3]" />}
                  <span>{g.name}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={savePreferences}
              disabled={!selected.length}
              className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-rose-900/30 transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Sparkles size={14} />
              Save & Update Recommendations
            </button>
          </div>
        </div>
      )}

      {/* Recommendations Output */}
      {selected.length === 0 && !editing ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/40 p-8 text-center">
          <p className="text-sm font-medium text-zinc-300">No favorite genres selected yet.</p>
          <p className="mt-1 text-xs text-zinc-500">
            Pick a few genres above to generate your customized feed.
          </p>
          <button
            onClick={() => setEditing(true)}
            className="mt-4 rounded-full bg-rose-600 px-5 py-2 text-xs font-semibold text-white hover:bg-rose-500"
          >
            Choose Genres
          </button>
        </div>
      ) : (
        <MovieGrid
          items={results}
          loading={fetchingRecs}
          emptyMessage="No titles available for the chosen genre combination."
        />
      )}
    </section>
  );
}
