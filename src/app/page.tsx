import { Flame, TrendingUp } from "lucide-react";
import { getTrending } from "@/lib/tmdb";
import MovieGrid from "@/components/MovieGrid";
import HeroSection from "@/components/HeroSection";
import ForYou from "@/components/ForYou";

export const revalidate = 3600;

export default async function HomePage() {
  const trending = await getTrending();

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      {/* 1. High-Impact Responsive Hero Section */}
      <HeroSection />

      {/* 2. Personalized Taste Profile & Genre Picks */}
      <ForYou />

      {/* 3. Trending Cinema Section */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400 border border-amber-500/20">
              <Flame size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Trending This Week
                </h2>
                <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-xs font-semibold text-rose-400 border border-rose-500/25">
                  Popular Now
                </span>
              </div>
              <p className="text-xs text-zinc-400 sm:text-sm">
                The most watched and talked-about movies and television series worldwide.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <TrendingUp size={14} />
            <span>Updated hourly via TMDB</span>
          </div>
        </div>

        <MovieGrid
          items={trending}
          emptyMessage="Trending titles are currently unavailable. Check your connection or try searching directly."
        />
      </section>
    </div>
  );
}
