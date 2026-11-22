import Link from "next/link";
import { HelpCircle, Mail, Compass } from "lucide-react";
import FaqItem from "@/components/FaqItem";

const faqs = [
  {
    question: "What is RepoMedia?",
    answer:
      "RepoMedia is a cinema discovery platform designed to end endless streaming catalog scrolling. You can describe whatever mood or hybrid premise you feel like watching in natural language, and our AI maps your input to movies, shows, and web series with verified streaming links and official trailers.",
  },
  {
    question: "How does the AI smart recommendation work?",
    answer:
      "Our AI analyzes semantic cues — such as genre, aesthetic, pacing, similar references, and tone. It translates your prompt into mapped genre vectors and filters against TMDB's catalog to surface relevant titles tailored to your request.",
  },
  {
    question: "Why isn't a title streaming in my specific region?",
    answer:
      "Streaming licensing rights are geographically restricted and vary by country. RepoMedia presents primary streaming partners based on available provider APIs (US/Global default). You can click 'View all region options via JustWatch' on any title page to check availability for other regions.",
  },
  {
    question: "Where does the movie, trailer, and show data come from?",
    answer:
      "All metadata, posters, backdrops, cast directories, and trailers are powered by The Movie Database (TMDB), a community-built entertainment database with millions of titles.",
  },
  {
    question: "How do I share a movie or show recommendation?",
    answer:
      "Click the Share button on any title detail page. On mobile devices, this opens your native share sheet (WhatsApp, iMessage, etc.). On desktop browsers, it copies the direct link straight to your clipboard.",
  },
  {
    question: "Is RepoMedia completely free?",
    answer:
      "Yes. RepoMedia is 100% free to browse, search, and discover. External streaming platforms (like Netflix, Apple TV, Prime) may require their respective subscriptions or rental fees.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10 py-4 sm:py-8">
      {/* Editorial Header */}
      <div className="flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rose-400 mb-3">
          <HelpCircle size={14} />
          <span>Help & Answers</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 max-w-lg text-sm text-zinc-400 sm:text-base">
          Everything you need to know about finding what to watch, AI recommendations, and streaming links.
        </p>
      </div>

      {/* Accordion List */}
      <div className="flex flex-col gap-3">
        {faqs.map((f, i) => (
          <FaqItem
            key={f.question}
            question={f.question}
            answer={f.answer}
            defaultOpen={i === 0}
          />
        ))}
      </div>

      {/* Support Callout Card */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/10 bg-gradient-to-r from-zinc-900/80 via-zinc-900/60 to-rose-950/20 p-6 backdrop-blur-xl sm:flex-row sm:p-8">
        <div className="flex flex-col text-center sm:text-left">
          <h3 className="text-lg font-bold text-white">Have more questions or feedback?</h3>
          <p className="text-xs text-zinc-400 sm:text-sm">
            We are always improving our discovery engine and streaming data links.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-800/80 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700"
          >
            <Compass size={14} />
            <span>Start Exploring</span>
          </Link>
          <a
            href="mailto:hello@repomedia.app"
            className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-rose-950/50 transition hover:bg-rose-500"
          >
            <Mail size={14} />
            <span>Contact Support</span>
          </a>
        </div>
      </div>
    </div>
  );
}
