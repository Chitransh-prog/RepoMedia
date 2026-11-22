import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Film, Tv, Video as VideoIcon, User } from "lucide-react";
import { getDetail, posterUrl, backdropUrl } from "@/lib/tmdb";
import { MediaType } from "@/types/media";
import WatchProviders from "@/components/WatchProviders";
import TrailerPlayer from "@/components/TrailerPlayer";
import ShareButton from "@/components/ShareButton";
import RatingBadge from "@/components/RatingBadge";

interface Props {
  params: Promise<{ type: MediaType; id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { type, id } = await params;
  try {
    const detail = await getDetail(type, id);
    const image = posterUrl(detail.posterPath, "w500");

    return {
      title: `${detail.title} — Where to Watch on RepoMedia`,
      description: detail.overview || `Watch ${detail.title} on streaming platforms with trailers and reviews.`,
      openGraph: {
        title: detail.title,
        description: detail.overview,
        images: [image],
      },
    };
  } catch {
    return {
      title: "Title Detail — RepoMedia",
      description: "Find where to watch movies and series.",
    };
  }
}

export default async function TitlePage({ params }: Props) {
  const { type, id } = await params;
  const detail = await getDetail(type, id);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const shareUrl = `${siteUrl}/title/${type}/${id}`;
  const backdrop = backdropUrl(detail.backdropPath);
  const isMovie = detail.type === "movie";
  const releaseYear = detail.releaseDate ? detail.releaseDate.slice(0, 4) : "";

  return (
    <div className="relative flex flex-col gap-10">
      {/* Ambient Backdrop Banner */}
      {backdrop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-[480px] w-screen -translate-x-1/2 overflow-hidden opacity-30"
        >
          <Image
            src={backdrop}
            alt={detail.title}
            fill
            priority
            className="object-cover object-top blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/80 to-zinc-950" />
        </div>
      )}

      {/* Navigation Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-3.5 py-1.5 text-xs font-semibold text-zinc-300 backdrop-blur-md transition hover:border-white/25 hover:bg-zinc-800 hover:text-white"
        >
          <ArrowLeft size={14} />
          <span>Back to Catalog</span>
        </Link>

        <ShareButton title={detail.title} url={shareUrl} />
      </div>

      {/* Hero Media & Overview */}
      <div className="flex flex-col gap-8 md:flex-row md:items-start lg:gap-12">
        {/* Left: Poster */}
        <div className="relative mx-auto aspect-[2/3] w-56 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl shadow-black/80 md:mx-0 md:w-72">
          {detail.posterPath ? (
            <Image
              src={posterUrl(detail.posterPath, "w500")}
              alt={detail.title}
              fill
              priority
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-zinc-600">
              <Film size={48} className="mb-2 text-zinc-700" />
              <span className="text-sm font-semibold">{detail.title}</span>
            </div>
          )}

          {/* Rating Pill overlay */}
          <div className="absolute right-3 top-3">
            <RatingBadge rating={detail.rating} size="md" />
          </div>
        </div>

        {/* Right: Metadata, Overview & Streaming */}
        <div className="flex flex-1 flex-col gap-5">
          {/* Tag & Title */}
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-rose-400">
                {isMovie ? <Film size={12} /> : <Tv size={12} />}
                {isMovie ? "Movie" : "TV Series"}
              </span>

              {releaseYear && (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-900/80 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
                  <Calendar size={12} className="text-zinc-500" />
                  {releaseYear}
                </span>
              )}

              {detail.runtime ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-900/80 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
                  <Clock size={12} className="text-zinc-500" />
                  {detail.runtime} min
                </span>
              ) : null}

              {detail.numberOfSeasons ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-900/80 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
                  <Tv size={12} className="text-zinc-500" />
                  {detail.numberOfSeasons} season{detail.numberOfSeasons > 1 ? "s" : ""}
                </span>
              ) : null}
            </div>

            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              {detail.title}
            </h1>

            {/* Genre Pills */}
            {detail.genres.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1.5">
                {detail.genres.map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-white/5 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300"
                  >
                    {g}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Synopsis */}
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Synopsis
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              {detail.overview || "No overview is currently available for this title."}
            </p>
          </div>

          {/* Available Streaming Platforms */}
          <div className="flex flex-col gap-2 pt-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Where to Watch
            </h2>
            <WatchProviders data={detail.watchProviders} title={detail.title} />
          </div>
        </div>
      </div>

      {/* Official Trailer Section */}
      <section className="flex flex-col gap-4 border-t border-white/10 pt-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/20">
            <VideoIcon size={16} />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white">Official Trailer</h2>
        </div>
        <TrailerPlayer trailer={detail.trailer} />
      </section>

      {/* Cast & Characters */}
      {detail.cast.length > 0 && (
        <section className="flex flex-col gap-4 border-t border-white/10 pt-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/20">
              <User size={16} />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">Top Cast</h2>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 pt-1 scrollbar-thin">
            {detail.cast.map((c) => (
              <div
                key={c.name}
                className="group flex w-28 shrink-0 flex-col items-center text-center"
              >
                <div className="relative mb-2 h-24 w-24 overflow-hidden rounded-full border-2 border-white/10 bg-zinc-900 shadow-md transition-transform group-hover:scale-105 group-hover:border-rose-500/40">
                  {c.profilePath ? (
                    <Image
                      src={posterUrl(c.profilePath)}
                      alt={c.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-zinc-500 font-bold text-sm">
                      {c.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>
                <p className="w-full truncate text-xs font-semibold text-zinc-200 group-hover:text-rose-400">
                  {c.name}
                </p>
                <p className="w-full truncate text-[11px] text-zinc-500">
                  {c.character || "Cast"}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
