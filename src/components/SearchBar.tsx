"use client";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  placeholder?: string;
  initialValue?: string;
  className?: string;
}

export default function SearchBar({
  placeholder = "Search movies, shows, genres...",
  initialValue = "",
  className = "",
}: SearchBarProps) {
  const router = useRouter();
  const [q, setQ] = useState(initialValue);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  }

  function handleClear() {
    setQ("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`group relative flex w-full items-center ${className}`}
    >
      <div className="pointer-events-none absolute left-3.5 flex items-center text-zinc-400 group-focus-within:text-rose-400">
        <Search size={17} />
      </div>

      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") handleClear();
        }}
        placeholder={placeholder}
        className="w-full rounded-full border border-white/10 bg-zinc-900/80 py-2.5 pl-10 pr-10 text-sm text-zinc-100 placeholder-zinc-500 shadow-inner backdrop-blur-md transition-all duration-200 outline-none hover:border-white/20 focus:border-rose-500/80 focus:bg-zinc-900 focus:ring-4 focus:ring-rose-500/15"
      />

      {q.trim() && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3.5 flex h-5 w-5 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
          aria-label="Clear search"
        >
          <X size={13} />
        </button>
      )}
    </form>
  );
}
