import Link from "next/link";
import { ArrowRight, Gift, Lock, Sparkles } from "lucide-react";
import { DEMO_PIN, DEMO_SLUG } from "@/lib/seed";

export default function HomePage() {
  return (
    <main className="sky-gradient-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12">
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#5CDBFF]/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#FF8FB8]/25 blur-3xl" />

      <div className="glass-card relative z-10 w-full max-w-xl rounded-3xl p-7 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E3F8FF] text-3xl shadow-sm">
          🐱🪷
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B8EFFF]/80 px-3.5 py-1 text-xs font-bold text-[#0B3A53]">
          <Sparkles className="h-3.5 w-3.5 text-[#00C8FF]" />
          Sky Blue • Sunflower • Lotus Edition
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B3A53] sm:text-4xl">
          Birthday Surprise Builder 💙🪷
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#0B3A53]/75 sm:text-base">
          Create a 4-digit PIN-locked birthday surprise with kawaii kittens, a
          realistic layered cake, a 3D photo flipbook, Song 1 &amp; Song 2
          (MP3 or YouTube), an old-paper letter, and a blooming Lotus Collage
          finale.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/admin"
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold transition hover:scale-[1.02] active:scale-[0.98]"
          >
            <Gift className="h-4 w-4" />
            Create a Surprise
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href={`/b/${DEMO_SLUG}`}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#5CDBFF] bg-white/85 px-6 py-3.5 text-sm font-bold text-[#0B3A53] shadow-sm transition hover:bg-white active:scale-[0.98]"
          >
            <Lock className="h-4 w-4 text-[#00C8FF]" />
            Try Seeded Demo
          </Link>
        </div>

        <div className="mt-6 rounded-2xl border border-[#B8EFFF] bg-[#E3F8FF]/75 px-4 py-3 text-xs text-[#0B3A53]/80">
          <span className="font-bold">Demo PIN:</span> Visit{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-[#00C8FF]">
            /b/{DEMO_SLUG}
          </code>{" "}
          and enter 4-digit PIN{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-[#7A4A1E]">
            {DEMO_PIN}
          </code>
        </div>
      </div>
    </main>
  );
}
