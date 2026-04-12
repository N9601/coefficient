import Link from 'next/link';
import { ArrowRight, BarChart3, BrainCircuit, Layers3, Target } from 'lucide-react';
import FloatingWords from '../components/landing/FloatingWords';
import { WORD_BANK } from '../lib/wordBank';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gray-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(37,99,235,0.14),transparent_52%),radial-gradient(circle_at_85%_20%,rgba(16,185,129,0.12),transparent_48%),radial-gradient(circle_at_50%_100%,rgba(99,102,241,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:64px_64px] opacity-30" />
      <FloatingWords />

      <div className="relative px-4 py-10">
        <div className="mx-auto w-full max-w-6xl">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-md">
                C
              </div>
              <div>
                <p className="text-sm font-semibold tracking-tight text-gray-900">Coefficient</p>
                <p className="text-xs text-gray-600">Modern vocabulary practice</p>
              </div>
            </div>
            <nav className="hidden items-center gap-2 sm:flex">
              <Link
                href="/library"
                className="rounded-xl border border-gray-200 bg-white/70 px-3 py-2 text-sm font-medium text-gray-700 backdrop-blur transition hover:bg-white"
              >
                Library
              </Link>
              <Link
                href="/home"
                className="rounded-xl border border-gray-200 bg-white/70 px-3 py-2 text-sm font-medium text-gray-700 backdrop-blur transition hover:bg-white"
              >
                Open App
              </Link>
            </nav>
          </header>

          <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-gray-200 bg-white/80 p-8 shadow-xl backdrop-blur">
              <p className="text-sm font-medium uppercase tracking-wide text-blue-700">For GRE and SAT</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-gray-900 sm:text-6xl">
                Drill advanced words.
                <span className="text-blue-700"> Remember them.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base text-gray-600 sm:text-lg">
                A two-step daily loop built for retention: quick recognition first, then recall under pressure.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/home"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-md transition hover:bg-blue-700"
                >
                  Start Today&apos;s Loop
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="inline-flex items-center rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600">
                  No signup required for v1
                </span>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-gray-200 bg-white px-4 py-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Daily deck</p>
                  <p className="mt-1 text-2xl font-semibold text-gray-900">5</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white px-4 py-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Matrix tries</p>
                  <p className="mt-1 text-2xl font-semibold text-gray-900">6</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white px-4 py-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Session time</p>
                  <p className="mt-1 text-2xl font-semibold text-gray-900">10m</p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Library Preview</p>
                <p className="mt-2 text-sm text-gray-700">
                  Browse <span className="font-semibold text-gray-900">{WORD_BANK.length}</span> words with meanings and synonyms.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {WORD_BANK.slice(0, 10).map((entry) => (
                    <span
                      key={entry.id}
                      className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gray-700"
                    >
                      {entry.word}
                    </span>
                  ))}
                </div>
                <Link className="mt-4 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-800" href="/library">
                  Explore the Library →
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur">
              <p className="text-sm font-semibold text-gray-900">How it works</p>
              <div className="mt-4 grid gap-4">
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
                  <BrainCircuit className="h-5 w-5 text-blue-600" />
                  <h2 className="mt-3 text-lg font-semibold text-gray-900">Swipe Deck</h2>
                  <p className="mt-1 text-sm text-gray-600">Mark each word as Got it or Review in seconds.</p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
                  <Target className="h-5 w-5 text-blue-600" />
                  <h2 className="mt-3 text-lg font-semibold text-gray-900">Lekto Matrix</h2>
                  <p className="mt-1 text-sm text-gray-600">Recall the hidden word chosen from the same deck.</p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
                  <Layers3 className="h-5 w-5 text-blue-600" />
                  <h2 className="mt-3 text-lg font-semibold text-gray-900">Daily Variables</h2>
                  <p className="mt-1 text-sm text-gray-600">Deterministic daily set for consistent practice.</p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
                  <BarChart3 className="h-5 w-5 text-blue-600" />
                  <h2 className="mt-3 text-lg font-semibold text-gray-900">Measurable Progress</h2>
                  <p className="mt-1 text-sm text-gray-600">Track what sticks and what needs repetition.</p>
                </div>
              </div>
            </div>
          </section>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white/70 p-4 text-sm text-gray-600 shadow-md backdrop-blur">
            <p>Coefficient v1. Built for focused study.</p>
            <Link className="font-medium text-blue-700 hover:text-blue-800" href="/home">
              Enter App
            </Link>
          </footer>
        </div>
      </div>
    </main>
  );
}
