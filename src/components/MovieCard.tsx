import Link from "next/link";
import Image from "next/image";
import { Film, Tv } from "lucide-react";
import { MediaItem } from "@/types/media";
import { posterUrl } from "@/lib/tmdb";
import RatingBadge from "./RatingBadge";

export default function MovieCard({ item }: { item: MediaItem }) {
  const isMovie = item.type === "movie";
  const releaseYear = item.releaseDate ? item.releaseDate.slice(0, 4) : "";
  const hasPoster = Boolean(item.posterPath);

  return (
    <Link
      href={`/title/${item.type}/${item.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/90 shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/40 hover:shadow-2xl hover:shadow-rose-950/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
    >
      {/* Poster Media Box */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-950">
        {hasPoster ? (
          <Image
            src={posterUrl(item.posterPath, "w500")}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-zinc-600">
            {isMovie ? <Film size={36} className="mb-2 text-zinc-700" /> : <Tv size={36} className="mb-2 text-zinc-700" />}
            <span className="text-xs font-medium text-zinc-500">{item.title}</span>
          </div>
        )}

        {/* Gradient shadow for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-black/30 pointer-events-none" />

        {/* Media type tag (top-left) */}
        <div className="absolute left-2.5 top-2.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-300 backdrop-blur-md">
            {isMovie ? "Movie" : "TV"}
          </span>
        </div>

        {/* Rating Badge (top-right) */}
        <div className="absolute right-2.5 top-2.5">
          <RatingBadge rating={item.rating} />
        </div>
      </div>

      {/* Title & Metadata Details */}
      <div className="flex flex-1 flex-col justify-between p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-zinc-100 transition-colors group-hover:text-rose-400">
          {item.title}
        </h3>
        <div className="mt-1 flex items-center justify-between text-xs text-zinc-400">
          <span>{releaseYear || "TBA"}</span>
          <span className="text-[11px] font-medium text-rose-400/90 opacity-0 transition-opacity group-hover:opacity-100">
            Details &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
