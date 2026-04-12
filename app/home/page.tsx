import Link from 'next/link';
import { BookOpenCheck, ChevronRight, Crosshair, House } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-blue-600">Home</p>
              <h1 className="mt-1 text-3xl font-semibold text-gray-900">Your Daily Lexicon Loop</h1>
              <p className="mt-2 text-sm text-gray-600">
                Complete the learning deck first, then test your memory in the matrix.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              <House className="h-4 w-4" />
              Landing
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
            <BookOpenCheck className="h-5 w-5 text-blue-600" />
            <h2 className="mt-3 text-2xl font-semibold text-gray-900">1. Swipe Deck</h2>
            <p className="mt-2 text-sm text-gray-600">
              Review 5 advanced words and mark each one as understood or needs review.
            </p>
            <Link
              href="/learn"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Start Learning
              <ChevronRight className="h-4 w-4" />
            </Link>
          </article>

          <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
            <Crosshair className="h-5 w-5 text-blue-600" />
            <h2 className="mt-3 text-2xl font-semibold text-gray-900">2. Lekto Matrix</h2>
            <p className="mt-2 text-sm text-gray-600">
              Guess the hidden daily word chosen from the same 5 words you just studied.
            </p>
            <Link
              href="/matrix"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Open Matrix
              <ChevronRight className="h-4 w-4" />
            </Link>
          </article>
        </section>
      </div>
    </main>
  );
}
