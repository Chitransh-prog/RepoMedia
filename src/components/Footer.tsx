import Link from "next/link";
import Image from "next/image";
import { Mail, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-zinc-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
          {/* Brand Info */}
          <div className="flex flex-col gap-3 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl bg-rose-600 p-0.5 shadow-md shadow-rose-950/50">
                <Image src="/Logo.png" width={30} height={30} alt="RepoMedia logo" className="rounded-lg object-cover" />
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                Repo<span className="text-rose-500">Media</span>
              </span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-zinc-400">
              The modern streaming companion. Discover where to watch movies, series, and web shows with AI-assisted vibe discovery, official trailers, and streaming platform links.
            </p>
          </div>

          {/* Column 1: Explore */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
              Explore
            </h3>
            <ul className="flex flex-col gap-2 text-xs text-zinc-400">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Trending Titles
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition hover:text-white">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/search?q=Oscar" className="transition hover:text-white">
                  Award Winners
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Data & Attribution */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
              Data & API
            </h3>
            <ul className="flex flex-col gap-2 text-xs text-zinc-400">
              <li>
                <a
                  href="https://www.themoviedb.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-white"
                >
                  <span>The Movie Database</span>
                  <ExternalLink size={11} />
                </a>
              </li>
              <li>
                <a
                  href="https://groq.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-white"
                >
                  <span>Groq AI Inference</span>
                  <ExternalLink size={11} />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
              Get in Touch
            </h3>
            <div className="flex items-center gap-2">
              <a
                href="mailto:hello@repomedia.app"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-rose-500/30 hover:bg-zinc-800 hover:text-white"
                aria-label="Send email to hello@repomedia.app"
              >
                <Mail size={14} className="text-rose-400" />
                <span>hello@repomedia.app</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-center text-[11px] text-zinc-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} RepoMedia. This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
          <p className="flex items-center gap-1">
            Built with care for film & TV enthusiasts.
          </p>
        </div>
      </div>
    </footer>
  );
}
