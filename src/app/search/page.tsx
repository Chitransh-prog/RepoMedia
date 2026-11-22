import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { searchMulti } from "@/lib/tmdb";
import MovieGrid from "@/components/MovieGrid";
import SearchBar from "@/components/SearchBar";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q || "").trim();
  const results = query ? await searchMulti(query) : [];

  const POPULAR_SEARCHES = ["Dune", "Interstellar", "Breaking Bad", "Spider-Man", "The Bear", "Succession"];

  return (
    <div className="flex flex-col gap-8 py-2">
      {/* Back button & Breadcrumbs */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md transition hover:border-white/20 hover:bg-zinc-800 hover:text-white"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Search Header & Input Box */}
      <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur-xl sm:p-8">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Search Catalog
          </span>
          <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            {query ? (
              <>
                Results for <span className="text-rose-500">&ldquo;{query}&rdquo;</span>
              </>
            ) : (
              "Explore all movies & TV series"
            )}
          </h1>
          <p className="text-xs text-zinc-400 sm:text-sm">
            {query
              ? `Found ${results.length} title${results.length === 1 ? "" : "s"} matching your search query.`
              : "Type a title, character, or director name below to find where it's streaming."}
          </p>
        </div>

        <div className="max-w-xl pt-2">
          <SearchBar initialValue={query} placeholder="Search another title or genre..." />
        </div>

        {/* Quick popular suggestions */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-semibold text-zinc-500">Popular searches:</span>
          {POPULAR_SEARCHES.map((item) => (
            <Link
              key={item}
              href={`/search?q=${encodeURIComponent(item)}`}
              className="rounded-full border border-white/10 bg-zinc-950/60 px-3 py-1 text-xs text-zinc-300 hover:border-rose-500/30 hover:text-white"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>

      {/* Grid Results */}
      <section className="flex flex-col gap-4">
        <MovieGrid
          items={results}
          emptyMessage={
            query
              ? `No movies or TV shows found matching "${query}".`
              : "Enter a title above to search the global entertainment catalog."
          }
        />
      </section>
    </div>
  );
}
