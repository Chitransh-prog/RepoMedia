"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Film,
  Tv,
  Layers,
  ArrowRight,
  Loader2,
  RefreshCw,
  Search,
  Tv2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import MovieGrid from "./MovieGrid";
import { MediaItem } from "@/types/media";

type FormatMode = "both" | "movie" | "tv";
type SearchTab = "ai" | "direct";

const INSPIRATION_PROMPTS = [
  "Mind-bending sci-fi with an unexpected twist",
  "Cozy rainy-day comfort watch",
  "Dark psychological thriller mini-series",
  "90s crime comedy with snappy dialogue",
  "High-stakes investigative journalism",
  "Heartwarming animation for movie night",
  "Slow-burn murder mystery in a small town",
];

const STREAMING_SERVICES = [
  { name: "Netflix", color: "from-red-600/20 to-red-600/5", border: "border-red-500/30", text: "text-red-400" },
  { name: "Prime Video", color: "from-sky-600/20 to-sky-600/5", border: "border-sky-500/30", text: "text-sky-400" },
  { name: "Disney+", color: "from-blue-600/20 to-blue-600/5", border: "border-blue-500/30", text: "text-blue-400" },
  { name: "Apple TV+", color: "from-zinc-400/20 to-zinc-400/5", border: "border-zinc-400/30", text: "text-zinc-200" },
  { name: "Max", color: "from-purple-600/20 to-purple-600/5", border: "border-purple-500/30", text: "text-purple-400" },
];

export default function HeroSection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTab>("ai");
  const [aiQuery, setAiQuery] = useState("");
  const [directQuery, setDirectQuery] = useState("");
  const [formatMode, setFormatMode] = useState<FormatMode>("both");

  // AI results state
  const [results, setResults] = useState<MediaItem[]>([]);
  const [mood, setMood] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function handleAiSubmit(
    e?: React.FormEvent,
    customQuery?: string,
    customMode?: FormatMode,
    explicitMode = false
  ) {
    if (e) e.preventDefault();
    const queryToUse = customQuery !== undefined ? customQuery : aiQuery;
    const modeToUse = customMode !== undefined ? customMode : formatMode;
    if (!queryToUse.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch("/api/smart-recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: queryToUse.trim(),
          mode: modeToUse,
          explicitMode,
        }),
      });
      const data = await res.json();
      setResults(data.results ?? []);
      setMood(data.interpreted?.mood ?? null);
    } catch (err) {
      console.error("AI discovery failed:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  function handleFormatChange(nextMode: FormatMode) {
    setFormatMode(nextMode);
    if (searched && aiQuery.trim()) {
      handleAiSubmit(undefined, aiQuery, nextMode, true);
    }
  }

  function handleSelectSuggestion(suggestion: string) {
    setAiQuery(suggestion);
    handleAiSubmit(undefined, suggestion);
  }

  function handleClear() {
    setAiQuery("");
    setResults([]);
    setMood(null);
    setSearched(false);
  }

  function handleDirectSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = directQuery.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  }

  const formatOptions: { value: FormatMode; label: string; icon: React.ElementType }[] = [
    { value: "both", label: "All Formats", icon: Layers },
    { value: "movie", label: "Movies", icon: Film },
    { value: "tv", label: "TV Shows", icon: Tv },
  ];

  return (
    <section className="relative w-full overflow-hidden pt-2 pb-6 sm:py-6 lg:py-10">
      {/* Background radial ambient lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[380px] w-[95vw] max-w-5xl -translate-x-1/2 rounded-full bg-gradient-to-b from-rose-600/20 via-rose-600/5 to-transparent blur-[120px]"
      />

      <div className="flex flex-col items-center gap-8 text-center sm:gap-10">
        {/* Eyebrow & Headline Header */}
        <div className="flex max-w-4xl flex-col items-center gap-4 px-2 sm:px-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300 shadow-sm backdrop-blur-md sm:text-xs">
            <Sparkles size={13} className="text-rose-400 animate-pulse" />
            <span>AI-Powered Cinema Discovery</span>
          </div>

          <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Stop scrolling. Find what to stream{" "}
            <span className="bg-gradient-to-r from-rose-400 via-red-500 to-amber-300 bg-clip-text text-transparent">
              tonight.
            </span>
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base md:text-lg">
            Find where any movie or show is streaming across all major platforms. Describe what you feel like watching in plain language, or look up any title directly.
          </p>

          {/* Supported Streaming Service Badges */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mr-1 sm:text-xs">
              Streaming on:
            </span>
            {STREAMING_SERVICES.map((s) => (
              <span
                key={s.name}
                className={`inline-flex items-center gap-1 rounded-full border bg-gradient-to-r px-2.5 py-1 text-[11px] font-medium backdrop-blur-md sm:text-xs ${s.border} ${s.color} ${s.text}`}
              >
                <Tv2 size={11} />
                {s.name}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Search & AI Discovery Card */}
        <div className="w-full max-w-4xl rounded-2xl border border-white/10 bg-zinc-900/80 p-4 shadow-2xl backdrop-blur-2xl sm:rounded-3xl sm:p-6 lg:p-8">
          {/* Dual Mode Switcher Tabs */}
          <div className="flex w-full items-center justify-center pb-4 sm:pb-6">
            <div className="flex w-full max-w-md items-center rounded-full border border-white/10 bg-zinc-950/80 p-1 shadow-inner backdrop-blur-md">
              <button
                type="button"
                onClick={() => setActiveTab("ai")}
                className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full py-2 text-xs font-bold transition-all sm:text-sm ${
                  activeTab === "ai"
                    ? "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md shadow-rose-950/50"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Sparkles size={14} />
                <span>AI Vibe Discovery</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("direct")}
                className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full py-2 text-xs font-bold transition-all sm:text-sm ${
                  activeTab === "direct"
                    ? "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md shadow-rose-950/50"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Search size={14} />
                <span>Direct Title Search</span>
              </button>
            </div>
          </div>

          {/* TAB 1: AI Vibe Discovery Form */}
          {activeTab === "ai" ? (
            <div className="flex flex-col gap-4 text-left">
              <form onSubmit={(e) => handleAiSubmit(e)} className="flex flex-col gap-4">
                <div className="relative">
                  <textarea
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="Describe your mood, e.g. '90s crime comedy with snappy dialogue', or 'dark atmospheric thriller like Severance'..."
                    rows={3}
                    className="w-full resize-none rounded-xl border border-white/10 bg-zinc-950/90 p-3.5 text-sm text-zinc-100 placeholder-zinc-500 shadow-inner backdrop-blur-md outline-none transition hover:border-white/20 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15 sm:rounded-2xl sm:p-4 sm:text-base"
                  />
                </div>

                {/* Inspiration Chips Carousel */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-400">
                    <span className="uppercase tracking-wider text-[11px] text-zinc-500">
                      Tap a mood to try:
                    </span>
                    <span className="text-[11px] text-zinc-500 sm:hidden">
                      Swipe for more &rarr;
                    </span>
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none sm:flex-wrap">
                    {INSPIRATION_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleSelectSuggestion(prompt)}
                        className="shrink-0 rounded-full border border-white/10 bg-zinc-800/60 px-3 py-1.5 text-xs text-zinc-300 backdrop-blur-sm transition hover:border-rose-500/40 hover:bg-zinc-800 hover:text-white active:scale-95"
                      >
                        &ldquo;{prompt}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>

                {/* Controls Bar: Format + Submit */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  {/* Format Pills */}
                  <div className="flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/80 p-1">
                    {formatOptions.map((opt) => {
                      const Icon = opt.icon;
                      const active = formatMode === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleFormatChange(opt.value)}
                          className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                            active
                              ? "bg-rose-600 text-white shadow-sm"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <Icon size={13} />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {searched && (
                      <button
                        type="button"
                        onClick={handleClear}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-800/80 px-4 text-xs font-semibold text-zinc-300 transition hover:bg-zinc-700 hover:text-white"
                      >
                        <RefreshCw size={13} />
                        <span>Clear</span>
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={loading || !aiQuery.trim()}
                      className="inline-flex h-10 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-6 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-rose-900/40 transition hover:from-rose-500 hover:to-red-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          <span>Searching Vibe...</span>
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

              {/* Results Presentation */}
              {searched && (
                <div className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Vibe Analysis:
                      </span>
                      <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-0.5 text-xs font-medium text-rose-300">
                        {mood || aiQuery}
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
          ) : (
            /* TAB 2: Direct Title Search */
            <div className="flex flex-col gap-4 text-left">
              <form onSubmit={handleDirectSubmit} className="flex flex-col gap-3">
                <div className="relative flex items-center">
                  <Search size={18} className="absolute left-4 text-zinc-400 pointer-events-none" />
                  <input
                    type="search"
                    value={directQuery}
                    onChange={(e) => setDirectQuery(e.target.value)}
                    placeholder="Search any title: e.g. Inception, Breaking Bad, The Bear, Succession..."
                    className="w-full rounded-2xl border border-white/10 bg-zinc-950/90 py-3.5 pl-11 pr-4 text-sm text-zinc-100 placeholder-zinc-500 shadow-inner outline-none transition hover:border-white/20 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15 sm:text-base"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-zinc-500">Quick suggestions:</span>
                    {["Dune", "Severance", "The Bear", "Oppenheimer", "Interstellar"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setDirectQuery(t);
                          router.push(`/search?q=${encodeURIComponent(t)}`);
                        }}
                        className="rounded-full border border-white/5 bg-zinc-800/80 px-2.5 py-1 text-xs text-zinc-300 hover:border-rose-500/30 hover:text-white"
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={!directQuery.trim()}
                    className="inline-flex h-10 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-rose-600 px-6 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-rose-900/30 transition hover:bg-rose-500 disabled:opacity-40"
                  >
                    <Search size={14} />
                    <span>Search Catalog</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Feature Highlights Trust Row */}
        <div className="grid w-full max-w-4xl grid-cols-2 gap-3 text-left sm:grid-cols-4 sm:gap-4">
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/5 bg-zinc-900/40 p-3 backdrop-blur-sm sm:p-3.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
              <Zap size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Instant Data</p>
              <p className="text-[11px] text-zinc-500">Live streaming availability</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-2xl border border-white/5 bg-zinc-900/40 p-3 backdrop-blur-sm sm:p-3.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
              <Sparkles size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">AI Vibe Match</p>
              <p className="text-[11px] text-zinc-500">Natural language search</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-2xl border border-white/5 bg-zinc-900/40 p-3 backdrop-blur-sm sm:p-3.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <Film size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">750K+ Titles</p>
              <p className="text-[11px] text-zinc-500">Movies & television</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-2xl border border-white/5 bg-zinc-900/40 p-3 backdrop-blur-sm sm:p-3.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <ShieldCheck size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">100% Free</p>
              <p className="text-[11px] text-zinc-500">No account required</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
