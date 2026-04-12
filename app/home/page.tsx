'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { BookOpenCheck, ChevronRight, Crosshair, House, LibraryBig, Sparkles } from 'lucide-react';
import { getDailyVariables } from '../../lib/dailyWords';
import { WORD_BANK } from '../../lib/wordBank';

const normalize = (value: string): string => value.toLowerCase().replace(/[^a-z]/g, '');

export default function HomePage() {
  const dailyWords = useMemo(() => getDailyVariables(), []);
  const deckLength = dailyWords.length > 0 ? normalize(dailyWords[0].word).length : 0;
  const spotlight = useMemo(() => WORD_BANK.slice(0, 3), []);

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

        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Today&apos;s Word Length</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">{deckLength || '—'}</p>
            <p className="mt-1 text-sm text-gray-600">Matrix guesses match this length.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Library Size</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">{WORD_BANK.length}</p>
            <p className="mt-1 text-sm text-gray-600">Seed words for daily decks.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Today&apos;s Deck</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {dailyWords.map((entry) => (
                <span
                  key={entry.id}
                  className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gray-700"
                >
                  {entry.word}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-[1fr_360px]">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Quick Actions</p>
                <h2 className="mt-2 text-2xl font-semibold text-gray-900">Stay in the loop</h2>
                <p className="mt-2 text-sm text-gray-600">Learn, test, then browse the library to reinforce patterns.</p>
              </div>
              <Sparkles className="h-5 w-5 text-blue-600" />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/learn"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Start Swipe Deck
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/matrix"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Open Matrix
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/library"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Browse Library
                <LibraryBig className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Spotlight</p>
            <h2 className="mt-2 text-xl font-semibold text-gray-900">Three words to remember</h2>
            <div className="mt-4 space-y-3">
              {spotlight.map((entry) => (
                <div key={entry.id} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-semibold uppercase tracking-wide text-gray-900">{entry.word}</p>
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">{entry.partOfSpeech}</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-700">{entry.definition}</p>
                </div>
              ))}
            </div>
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
