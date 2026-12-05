"use client";

import React, { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App error:", error);
  }, [error]);

  return (
    <main className="sky-gradient-bg flex min-h-screen items-center justify-center px-4">
      <div className="glass-card max-w-md rounded-3xl p-8 text-center">
        <p className="text-5xl">🐱💙</p>
        <h2 className="mt-4 text-2xl font-extrabold text-[#0B3A53]">
          Oops, a tiny hiccup!
        </h2>
        <p className="mt-2 text-sm text-[#0B3A53]/75">
          {error.message || "Something unexpected happened while loading this page."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-primary rounded-2xl px-6 py-3 text-sm font-bold"
          >
            Try Again 🔄
          </button>
          <Link
            href="/"
            className="rounded-2xl border border-[#B8EFFF] bg-white px-6 py-3 text-sm font-bold text-[#0B3A53]"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
