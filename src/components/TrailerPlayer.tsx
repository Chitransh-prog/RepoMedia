import { Play, Video as VideoIcon } from "lucide-react";
import { Video } from "@/types/media";

export default function TrailerPlayer({ trailer }: { trailer: Video | null }) {
  if (!trailer) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 p-10 text-center">
        <VideoIcon size={32} className="mb-2 text-zinc-600" />
        <p className="text-sm font-medium text-zinc-400">No official trailer available for this title.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl shadow-black/80">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${trailer.key}?rel=0`}
          title={trailer.name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
        <span className="truncate">{trailer.name}</span>
        <a
          href={`https://www.youtube.com/watch?v=${trailer.key}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-rose-400 hover:text-rose-300 hover:underline"
        >
          <Play size={12} className="fill-rose-400" />
          <span>Watch on YouTube</span>
        </a>
      </div>
    </div>
  );
}
