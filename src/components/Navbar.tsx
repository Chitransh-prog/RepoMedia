"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, HelpCircle, Compass } from "lucide-react";
import SearchBar from "./SearchBar";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Explore", icon: Compass },
    { href: "/faq", label: "FAQ", icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-opacity hover:opacity-95"
          aria-label="RepoMedia Home"
        >
          <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-rose-500 to-red-700 p-0.5 shadow-md shadow-rose-950/50">
            <Image
              src="/Logo.png"
              width={34}
              height={34}
              alt="RepoMedia"
              className="rounded-[10px] object-cover transition-transform group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 leading-none">
              <span className="text-lg font-black tracking-tight text-white">
                Repo<span className="text-rose-500">Media</span>
              </span>
              <span className="rounded-full bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-400 border border-rose-500/25">
                v2
              </span>
            </div>
            <span className="text-[11px] font-medium tracking-wide text-zinc-500">
              Where to watch
            </span>
          </div>
        </Link>

        {/* Desktop search + nav */}
        <div className="hidden flex-1 items-center justify-end gap-6 md:flex">
          <div className="w-full max-w-sm">
            <SearchBar placeholder="Search movies, TV series, actors..." />
          </div>

          <nav className="flex items-center gap-1.5" aria-label="Main Navigation">
            {links.map((l) => {
              const active = pathname === l.href;
              const Icon = l.icon;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                    active
                      ? "bg-white/10 text-white shadow-inner"
                      : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
                  }`}
                >
                  <Icon size={14} className={active ? "text-rose-400" : "text-zinc-500"} />
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/80 text-zinc-300 transition hover:bg-zinc-800 md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {open && (
        <div className="border-t border-white/10 bg-zinc-950/95 px-4 py-5 backdrop-blur-2xl md:hidden">
          <div className="mb-4">
            <SearchBar placeholder="Search titles..." />
          </div>

          <nav className="flex flex-col gap-1.5 text-sm" aria-label="Mobile Navigation">
            {links.map((l) => {
              const active = pathname === l.href;
              const Icon = l.icon;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 font-medium transition ${
                    active
                      ? "bg-rose-500/15 text-rose-400 border border-rose-500/20"
                      : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <Icon size={18} className={active ? "text-rose-400" : "text-zinc-400"} />
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
