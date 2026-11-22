"use client";
import { useState } from "react";
import { Share2, Check } from "lucide-react";

export default function ShareButton({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // user cancelled or fallback
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch (err) {
      console.error("Clipboard copy failed:", err);
    }
  }

  return (
    <button
      onClick={handleShare}
      type="button"
      className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-800/80 px-4 py-2.5 text-sm font-medium text-zinc-100 shadow-sm backdrop-blur-sm transition-all hover:border-zinc-600 hover:bg-zinc-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
      aria-label="Share this title"
    >
      {copied ? (
        <>
          <Check size={16} className="text-emerald-400" />
          <span className="text-emerald-400">Link Copied!</span>
        </>
      ) : (
        <>
          <Share2 size={16} className="text-zinc-300" />
          <span>Share</span>
        </>
      )}
    </button>
  );
}
