import Image from "next/image";
import { ExternalLink, Tv2, ShoppingBag, CreditCard } from "lucide-react";
import { WatchProvidersData, Provider } from "@/types/media";
import { getPlatformLink } from "@/lib/platformLinks";

interface WatchProvidersProps {
  data: WatchProvidersData | null;
  title: string;
}

function ProviderGroup({
  label,
  icon: Icon,
  providers,
  title,
  fallbackLink,
}: {
  label: string;
  icon: React.ElementType;
  providers: Provider[];
  title: string;
  fallbackLink: string | null;
}) {
  if (!providers.length) return null;

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
        <Icon size={14} className="text-rose-400" />
        <span>{label}</span>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {providers.map((p) => {
          const targetUrl =
            getPlatformLink(p.provider_name, title) ??
            fallbackLink ??
            `https://www.justwatch.com/us/search?q=${encodeURIComponent(title)}`;
          return (
            <a
              key={p.provider_id}
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-sm backdrop-blur-md transition-all hover:border-rose-500/40 hover:bg-zinc-800 hover:text-white"
            >
              <div className="relative h-6 w-6 overflow-hidden rounded-md bg-zinc-950">
                <Image
                  src={`https://image.tmdb.org/t/p/w45${p.logo_path}`}
                  alt={p.provider_name}
                  fill
                  className="object-cover"
                />
              </div>
              <span>{p.provider_name}</span>
              <ExternalLink size={12} className="text-zinc-500 group-hover:text-rose-400" />
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default function WatchProviders({ data, title }: WatchProvidersProps) {
  const hasProviders =
    data && (data.flatrate?.length > 0 || data.rent?.length > 0 || data.buy?.length > 0);

  if (!hasProviders) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-4 text-xs text-zinc-400">
        <p>Streaming availability is currently unavailable or unlisted in your region for this title.</p>
        <p className="mt-1 text-zinc-500">Check directly on Netflix, Prime Video, or Apple TV.</p>
      </div>
    );
  }

  // De-duplicate within groups
  const dedupe = (list: Provider[] = []) => {
    const seen = new Set<number>();
    return list.filter((p) => (seen.has(p.provider_id) ? false : seen.add(p.provider_id)));
  };

  const flatrate = dedupe(data?.flatrate);
  const rent = dedupe(data?.rent);
  const buy = dedupe(data?.buy);

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-zinc-950/60 p-5 backdrop-blur-xl">
      <ProviderGroup
        label="Stream Subscription"
        icon={Tv2}
        providers={flatrate}
        title={title}
        fallbackLink={data?.link}
      />
      <ProviderGroup
        label="Rent"
        icon={CreditCard}
        providers={rent}
        title={title}
        fallbackLink={data?.link}
      />
      <ProviderGroup
        label="Buy"
        icon={ShoppingBag}
        providers={buy}
        title={title}
        fallbackLink={data?.link}
      />

      {data?.link && (
        <div className="border-t border-white/5 pt-3">
          <a
            href={data.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 hover:underline"
          >
            <span>View all region options & rights via JustWatch</span>
            <ExternalLink size={12} />
          </a>
        </div>
      )}
    </div>
  );
}
