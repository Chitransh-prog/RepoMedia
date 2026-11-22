import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "RepoMedia — Find Where to Watch Movies & Shows",
  description: "Discover movies, TV shows, and web series with AI-powered search, official trailers, and real-time streaming availability.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="relative flex min-h-screen flex-col bg-zinc-950 font-sans text-zinc-100 antialiased selection:bg-rose-500/30 selection:text-white"
      >
        {/* Ambient background glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-rose-600/10 blur-[140px]" />
          <div className="absolute top-[35%] -right-60 h-[450px] w-[550px] rounded-full bg-purple-600/5 blur-[150px]" />
          <div className="absolute top-[70%] -left-60 h-[450px] w-[550px] rounded-full bg-rose-600/5 blur-[150px]" />
        </div>

        <Navbar />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
