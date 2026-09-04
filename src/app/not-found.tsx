import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Not Found | M2 Creative & Consulting",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-m2-obsidian text-white px-8 text-center">
      <div className="glow-bg" />
      <div className="relative z-10 max-w-lg space-y-6">
        <p className="font-mono text-xs text-m2-gold uppercase tracking-widest">
          ERROR_404 // ROUTE_NOT_FOUND
        </p>
        <h1 className="text-7xl font-bold font-heading tracking-tight">404</h1>
        <p className="text-m2-text-muted text-lg">
          This page does not exist. Return to the M2 homepage or explore the practice.
        </p>
        <Link
          href="/"
          className="inline-block bg-m2-gold text-black px-6 py-3 font-mono text-sm uppercase tracking-wide hover:bg-white transition-all"
        >
          Return to Command
        </Link>
      </div>
    </div>
  );
}
