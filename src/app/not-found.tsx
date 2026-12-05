import Link from "next/link";

export default function NotFound() {
  return (
    <main className="sky-gradient-bg flex min-h-screen items-center justify-center px-4">
      <div className="glass-card max-w-md rounded-3xl p-8 text-center">
        <p className="text-5xl">🎈🐱</p>
        <h1 className="mt-4 text-2xl font-extrabold text-[#0B3A53]">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-[#0B3A53]/75">
          The page you&apos;re looking for wandered off chasing a butterfly.
        </p>
        <Link
          href="/"
          className="btn-primary mt-6 inline-block rounded-2xl px-6 py-3 text-sm font-bold"
        >
          Back to Home 💙
        </Link>
      </div>
    </main>
  );
}
