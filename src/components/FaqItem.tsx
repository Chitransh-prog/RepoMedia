"use client";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqItem({
  question,
  answer,
  defaultOpen = false,
}: {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
        open
          ? "border-rose-500/30 bg-zinc-900/80 shadow-lg shadow-rose-950/10"
          : "border-white/10 bg-zinc-900/40 hover:border-white/20 hover:bg-zinc-900/60"
      }`}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-2xl"
      >
        <span className="flex items-center gap-3 text-sm font-semibold text-zinc-100 sm:text-base">
          <HelpCircle
            size={18}
            className={`shrink-0 transition-colors ${open ? "text-rose-400" : "text-zinc-500"}`}
          />
          {question}
        </span>
        <div
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-zinc-800/80 text-zinc-300 transition-transform duration-200 ${
            open ? "rotate-180 bg-rose-500/20 text-rose-300 border-rose-500/30" : ""
          }`}
        >
          <ChevronDown size={15} />
        </div>
      </button>

      {open && (
        <div className="border-t border-white/5 px-5 pb-5 pt-3">
          <p className="text-sm leading-relaxed text-zinc-400">{answer}</p>
        </div>
      )}
    </div>
  );
}
