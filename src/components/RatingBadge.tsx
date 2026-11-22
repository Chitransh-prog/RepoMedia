import { Star } from "lucide-react";

export default function RatingBadge({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  if (!rating || rating <= 0) return null;

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-zinc-950/75 backdrop-blur-md font-semibold text-amber-300 shadow-sm shadow-black/40 ${
        size === "md" ? "px-3 py-1 text-sm" : "px-2 py-0.5 text-xs"
      }`}
    >
      <Star size={size === "md" ? 14 : 11} className="fill-amber-400 text-amber-400" />
      <span>{rating.toFixed(1)}</span>
    </div>
  );
}
