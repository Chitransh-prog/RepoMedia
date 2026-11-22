import { Film } from "lucide-react";
import { MediaItem } from "@/types/media";
import MovieCard from "./MovieCard";

export function MovieCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/60 shadow">
      <div className="relative aspect-[2/3] w-full animate-shimmer bg-zinc-800" />
      <div className="p-3">
        <div className="h-4 w-3/4 rounded bg-zinc-800 animate-pulse" />
        <div className="mt-2 h-3 w-1/3 rounded bg-zinc-800/80 animate-pulse" />
      </div>
    </div>
  );
}

interface MovieGridProps {
  items: MediaItem[];
  emptyMessage?: string;
  loading?: boolean;
}

export default function MovieGrid({
  items,
  emptyMessage = "No titles found matching your search.",
  loading = false,
}: MovieGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-5">
        {Array.from({ length: 12 }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 p-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-800/80 text-zinc-400 mb-3">
          <Film size={24} />
        </div>
        <p className="text-base font-medium text-zinc-300">{emptyMessage}</p>
        <p className="mt-1 text-xs text-zinc-500">
          Try adjusting your search query, mood description, or selected filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-5">
      {items.map((item) => (
        <MovieCard key={`${item.type}-${item.id}`} item={item} />
      ))}
    </div>
  );
}
