"use client";
import { useState } from "react";
import { Sparkles, Film, Tv, Layers, ArrowRight, Loader2, RefreshCw } from "lucide-react";
import MovieGrid from "./MovieGrid";
import { MediaItem } from "@/types/media";

type Mode = "movie" | "tv" | "both";

const PROMPT_SUGGESTIONS = [
  "Mind-bending sci-fi with an unexpected twist",
  "Cozy rainy-day comfort watch",
  "Dark psychological thriller mini-series",
  "90s crime comedy with snappy dialogue",
  "High-stakes investigative journalism",
  "Heartwarming animation for a movie night",
];

export default function SmartRecommend() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<Mode>("both");
  const [results, setResults] = useState<MediaItem[]>([]);
  const [mood, setMood] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function handleSubmit(e?: React.FormEvent, customQuery?: string) {
    if (e) e.preventDefault();
    const activeQuery = customQuery !== undefined ? customQuery : query;
    if (!activeQuery.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch("/api/smart-recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: activeQuery.trim(), mode }),
      });
      const data = await res.json();
      setResults(data.results ?? []);
      setMood(data.interpreted?.mood ?? null);
    } catch (err) {
      console.error("Smart recommend error:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  function handleSelectSuggestion(suggestion: string) {
    setQuery(suggestion);
    handleSubmit(undefined, suggestion);
  }

  function handleClear() {
    setQuery("");
    setResults([]);
    setMood(null);
    setSearched(false);
  }

  const modes: { value: Mode; label: string; icon: React.ElementType }[] = [
    { value: "both", label: "All Formats", icon: Layers },
    { value: "movie", label: "Movies", icon: Film },
    { value: "tv", label: "TV Shows", icon: Tv },
  ];

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 via-zinc-900/50 to-zinc-950 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
      {/* Decorative ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-rose-600/15 blur-3xl"
      />

      <div className="relative z-10 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-bold tracking-wide text-rose-400">
            <Sparkles size={13} className="text-rose-400" />
            <span>AI NATURAL LANGUAGE DISCOVERY</span>
          </div>

          <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            What are you in the mood for tonight?
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
            Describe your craving in your own words — a vibe, an aesthetic, similar titles, or an emotion. Our AI analyzes your mood and maps it directly to streaming titles.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={(e) => handleSubmit(e)} className="flex flex-col gap-4">
          <div className="relative">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., 'Something like Interstellar and Arrival with emotional depth', or 'Fast-paced comedy mystery to watch with friends'..."
              rows={3}
              className="w-full resize-none rounded-2xl border border-white/10 bg-zinc-950/80 p-4 text-sm text-zinc-100 placeholder-zinc-500 shadow-inner backdrop-blur-md outline-none transition duration-200 hover:border-white/20 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15"
            />
          </div>

          {/* Quick inspiration pills */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Try an inspiration prompt:
            </span>
            <div className="flex flex-wrap gap-2">
              {PROMPT_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSelectSuggestion(suggestion)}
                  className="rounded-full border border-white/5 bg-zinc-800/60 px-3 py-1 text-xs text-zinc-300 backdrop-blur-sm transition-all hover:border-rose-500/40 hover:bg-zinc-800 hover:text-white active:scale-95"
                >
                  &ldquo;{suggestion}&rdquo;
                </button>
              ))}
            </div>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {/* Format selection */}
            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/70 p-1 backdrop-blur-md">
              {modes.map((m) => {
                const Icon = m.icon;
                const active = mode === m.value;
                return (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setMode(m.value)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-rose-600 text-white shadow-md shadow-rose-950/50"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <Icon size={13} />
                    {m.label}
                  </button>
                );
              })}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              {searched && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-800/80 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-zinc-700 hover:text-white"
                >
                  <RefreshCw size={13} />
                  Reset
                </button>
              )}

              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-rose-900/40 transition-all hover:from-rose-500 hover:to-red-500 hover:shadow-rose-900/60 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Analyzing vibe...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={15} />
                    <span>Get Recommendations</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Results Banner & Grid */}
        {searched && (
          <div className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  AI Vibe Match:
                </span>
                <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-0.5 text-xs font-medium text-rose-300">
                  {mood || query}
                </span>
              </div>
              {!loading && (
                <span className="text-xs text-zinc-500">
                  {results.length} title{results.length === 1 ? "" : "s"} found
                </span>
              )}
            </div>

            <MovieGrid
              items={results}
              loading={loading}
              emptyMessage="No direct matches found for this description. Try broadening your prompt or choosing another format."
            />
          </div>
        )}
      </div>
    </section>
  );
}
