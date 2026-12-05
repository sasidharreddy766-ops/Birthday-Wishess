"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#E3F8FF] p-4 font-sans text-[#0B3A53]">
        <div className="max-w-md rounded-3xl border-2 border-[#B8EFFF] bg-white/90 p-8 text-center shadow-xl">
          <p className="text-5xl">😿</p>
          <h2 className="mt-4 text-xl font-extrabold">
            Something went wrong
          </h2>
          <p className="mt-2 text-sm opacity-75">
            {error?.message || "Please refresh to continue."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-5 rounded-2xl bg-[#00C8FF] px-6 py-3 text-sm font-bold text-white"
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
