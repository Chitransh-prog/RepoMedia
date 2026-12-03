// Maps TMDB watch provider names (including variants like "Amazon Video",
// "Apple TV Store", "Netflix basic with Ads") to direct search URLs for that title.

type LinkBuilder = (title: string) => string;

const PLATFORM_PATTERNS: { match: string[]; build: LinkBuilder }[] = [
  {
    match: ["netflix"],
    build: (t) => `https://www.netflix.com/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["amazon prime video", "prime video", "amazon video"],
    build: (t) =>
      `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${encodeURIComponent(t)}`,
  },
  {
    match: ["apple tv"],
    build: (t) => `https://tv.apple.com/search?term=${encodeURIComponent(t)}`,
  },
  {
    match: ["jiohotstar", "hotstar"],
    build: (t) => `https://www.hotstar.com/in/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["disney plus", "disney+"],
    build: (t) => `https://www.disneyplus.com/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["google play", "google tv"],
    build: (t) =>
      `https://play.google.com/store/search?q=${encodeURIComponent(t)}&c=movies`,
  },
  {
    match: ["youtube"],
    build: (t) =>
      `https://www.youtube.com/results?search_query=${encodeURIComponent(t)}+movie+trailer`,
  },
  {
    match: ["fandango at home", "vudu"],
    build: (t) =>
      `https://athome.fandango.com/content/browse/search?searchString=${encodeURIComponent(t)}`,
  },
  {
    match: ["flixfling"],
    build: (t) =>
      `https://www.flixfling.com/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["plex"],
    build: (t) =>
      `https://watch.plex.tv/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["spectrum on demand"],
    build: (t) =>
      `https://watch.spectrum.net/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["hbo max", "max"],
    build: (t) => `https://play.max.com/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["paramount"],
    build: (t) => `https://www.paramountplus.com/search/?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["peacock"],
    build: (t) => `https://www.peacocktv.com/watch/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["hulu"],
    build: (t) => `https://www.hulu.com/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["crunchyroll"],
    build: (t) => `https://www.crunchyroll.com/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["tubi"],
    build: (t) => `https://tubitv.com/search/${encodeURIComponent(t)}`,
  },
  {
    match: ["pluto tv"],
    build: (t) => `https://pluto.tv/search/details?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["roku"],
    build: (t) => `https://therokuchannel.roku.com/search/${encodeURIComponent(t)}`,
  },
  {
    match: ["mubi"],
    build: (t) => `https://mubi.com/en/search/films?query=${encodeURIComponent(t)}`,
  },
  {
    match: ["jiocinema"],
    build: (t) => `https://www.jiocinema.com/search/${encodeURIComponent(t)}`,
  },
  {
    match: ["sonyliv"],
    build: (t) => `https://www.sonyliv.com/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["zee5"],
    build: (t) => `https://www.zee5.com/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["mgm"],
    build: (t) => `https://www.mgmplus.com/search?q=${encodeURIComponent(t)}`,
  },
  {
    match: ["starz"],
    build: (t) => `https://www.starz.com/us/en/search?q=${encodeURIComponent(t)}`,
  },
];

export function getPlatformLink(providerName: string, title: string): string | null {
  const normalized = providerName.toLowerCase().trim();
  for (const entry of PLATFORM_PATTERNS) {
    if (entry.match.some((key) => normalized.includes(key))) {
      return entry.build(title);
    }
  }
  return null;
}
