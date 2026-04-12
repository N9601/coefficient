import Link from 'next/link';
import { ArrowRight, BrainCircuit, Layers3, Target } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xl">
          <p className="text-sm font-medium uppercase tracking-wide text-blue-600">Coefficient</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Memorize advanced vocabulary with a daily learning loop.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-gray-600">
            Swipe through five words, then lock retention with the Lekto Matrix. Fast sessions, measurable mastery.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Start Today&apos;s Loop
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/matrix"
              className="inline-flex items-center rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Jump to Matrix
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
            <BrainCircuit className="h-5 w-5 text-blue-600" />
            <h2 className="mt-3 text-lg font-semibold text-gray-900">Swipe Deck</h2>
            <p className="mt-2 text-sm text-gray-600">Framer Motion swipe cards for rapid recognition and confidence tagging.</p>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
            <Layers3 className="h-5 w-5 text-blue-600" />
            <h2 className="mt-3 text-lg font-semibold text-gray-900">Daily Variables</h2>
            <p className="mt-2 text-sm text-gray-600">Deterministic five-word set so every day has a shared, consistent challenge.</p>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
            <Target className="h-5 w-5 text-blue-600" />
            <h2 className="mt-3 text-lg font-semibold text-gray-900">Lekto Matrix</h2>
            <p className="mt-2 text-sm text-gray-600">Wordle-style recall test with letter-state feedback and attempt tracking.</p>
          </article>
        </section>
      </div>
    </main>
  );
}
