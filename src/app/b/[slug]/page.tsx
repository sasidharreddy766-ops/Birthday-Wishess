import Link from "next/link";
import type { Metadata } from "next";
import { isSlugUnlocked } from "@/lib/auth";
import { getBirthdayBySlug, stripPasswordHash } from "@/lib/db";
import { BirthdayExperienceClient } from "@/components/experience/BirthdayExperienceClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "A Special Birthday Surprise 💙🪷",
  description: "Unlock your secret birthday surprise!",
};

export default async function BirthdaySlugPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const record = await getBirthdayBySlug(slug);

  if (!record) {
    return (
      <main className="sky-gradient-bg flex min-h-screen items-center justify-center px-4">
        <div className="glass-card max-w-md rounded-3xl p-8 text-center">
          <p className="text-5xl">🐱🎈</p>
          <h1 className="mt-4 text-2xl font-extrabold text-[#0B3A53]">
            Surprise Not Found
          </h1>
          <p className="mt-2 text-sm text-[#0B3A53]/75">
            We couldn&apos;t find a birthday page for{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-[#00C8FF]">
              /b/{slug}
            </code>
            . Double-check the link or create a new one!
          </p>
          <Link
            href="/admin"
            className="btn-primary mt-6 inline-block rounded-2xl px-6 py-3 text-sm font-bold"
          >
            Create a Birthday Surprise ✨
          </Link>
        </div>
      </main>
    );
  }

  const unlocked = isSlugUnlocked(slug);
  const initialUnlockedData = unlocked ? stripPasswordHash(record) : null;

  return (
    <BirthdayExperienceClient
      slug={slug}
      initialThemeId={record.themeId}
      initialUnlockedData={initialUnlockedData}
    />
  );
}
