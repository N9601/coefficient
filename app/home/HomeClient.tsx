'use client';

import Link from 'next/link';
import { BookOpenCheck, ChevronRight, Crosshair, House, LibraryBig, Sparkles, Wand2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { scoreSentence } from '../../lib/forge';
import type { CoefficientWord } from '../../types';

export default function HomeClient({
  dailyWords,
  deckLength,
  librarySizeLabel,
  spotlight,
}: {
  dailyWords: CoefficientWord[];
  deckLength: number;
  librarySizeLabel: string;
  spotlight: CoefficientWord[];
}) {
  const wordPool = useMemo(() => {
    const map = new Map<string, CoefficientWord>();
    for (const w of [...dailyWords, ...spotlight]) map.set(w.id, w);
    return Array.from(map.values());
  }, [dailyWords, spotlight]);

  const [sentenceWordId, setSentenceWordId] = useState<string>(wordPool[0]?.id ?? '');
  const [sentenceText, setSentenceText] = useState('');

  const sentenceWord = useMemo(
    () => wordPool.find((w) => w.id === sentenceWordId) ?? wordPool[0],
    [sentenceWordId, wordPool],
  );

  const sentenceResult = sentenceWord
    ? scoreSentence(sentenceText, sentenceWord)
    : { ok: false, message: 'Pick a word to begin.' };

  return (
    <main className="min-h-screen bg-transparent px-4 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-md backdrop-blur">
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
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white/80 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-white active:scale-[0.99]"
            >
              <House className="h-4 w-4" />
              Landing
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-blue-200 bg-white/80 p-6 shadow-md backdrop-blur">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Today&apos;s Word Length</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">{deckLength || '—'}</p>
            <p className="mt-1 text-sm text-gray-600">Matrix guesses match this length.</p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-white/80 p-6 shadow-md backdrop-blur">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Library Size</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">{librarySizeLabel}</p>
            <p className="mt-1 text-sm text-gray-600">Seed words for daily decks.</p>
          </div>
          <div className="rounded-2xl border border-indigo-200 bg-white/80 p-6 shadow-md backdrop-blur">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Today&apos;s Deck</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {dailyWords.map((entry) => (
                <span
                  key={entry.id}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium uppercase tracking-wide text-gray-700"
                >
                  {entry.word}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-[1fr_360px]">
          <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-xl">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Quick Actions</p>
                <h2 className="mt-2 text-2xl font-semibold text-gray-900">Pick a mode</h2>
                <p className="mt-2 text-sm text-gray-600">
                  Recognition → recall → usage. Keep sessions short and consistent.
                </p>
              </div>
              <Sparkles className="h-5 w-5 text-blue-600" />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Link
                href="/learn"
                className="inline-flex items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-gradient-to-br from-white to-blue-50 px-4 py-4 text-sm font-semibold text-gray-900 shadow-md transition hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpenCheck className="h-4 w-4 text-blue-700" />
                  Swipe Deck
                </span>
                <ChevronRight className="h-4 w-4 text-blue-700" />
              </Link>
              <Link
                href="/matrix"
                className="inline-flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-gradient-to-br from-white to-emerald-50 px-4 py-4 text-sm font-semibold text-gray-900 shadow-md transition hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="inline-flex items-center gap-2">
                  <Crosshair className="h-4 w-4 text-emerald-700" />
                  Lekto Matrix
                </span>
                <ChevronRight className="h-4 w-4 text-emerald-700" />
              </Link>
              <Link
                href="/library"
                className="inline-flex items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-gradient-to-br from-white to-indigo-50 px-4 py-4 text-sm font-semibold text-gray-900 shadow-md transition hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="inline-flex items-center gap-2">
                  <LibraryBig className="h-4 w-4 text-indigo-700" />
                  Library
                </span>
                <ChevronRight className="h-4 w-4 text-indigo-700" />
              </Link>
              <Link
                href="/forge"
                className="inline-flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-gradient-to-br from-white to-rose-50 px-4 py-4 text-sm font-semibold text-gray-900 shadow-md transition hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="inline-flex items-center gap-2">
                  <Wand2 className="h-4 w-4 text-rose-700" />
                  Sentence Forge
                </span>
                <ChevronRight className="h-4 w-4 text-rose-700" />
              </Link>
            </div>

            <div className="mt-4 rounded-2xl border border-rose-200 bg-gradient-to-br from-white to-rose-50 p-5 shadow-md">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">Sentence Rep</p>
                  <p className="mt-1 text-sm font-medium text-gray-900">
                    Use <span className="font-semibold uppercase text-rose-700">{sentenceWord?.word}</span> in a real sentence.
                  </p>
                  <p className="mt-1 text-sm text-gray-600">{sentenceWord?.definition}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (wordPool.length === 0) return;
                    const next = wordPool[Math.floor(Math.random() * wordPool.length)];
                    setSentenceWordId(next.id);
                    setSentenceText('');
                  }}
                  className="rounded-xl border border-rose-200 bg-white px-3 py-2 text-sm font-semibold text-rose-800 transition hover:bg-rose-50 active:scale-[0.99]"
                >
                  New word
                </button>
              </div>

              <textarea
                value={sentenceText}
                onChange={(e) => setSentenceText(e.target.value)}
                placeholder={`Write a sentence using "${sentenceWord?.word}"...`}
                className="mt-4 h-24 w-full resize-none rounded-xl border border-rose-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none ring-rose-500 transition focus:ring-2"
              />

              <div
                className={`mt-3 rounded-xl border px-4 py-3 ${
                  sentenceResult.ok ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-white'
                }`}
              >
                <p className={`text-sm font-semibold ${sentenceResult.ok ? 'text-emerald-800' : 'text-rose-800'}`}>
                  {sentenceResult.message}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSentenceText('')}
                  className="rounded-xl border border-rose-200 bg-white px-3 py-2 text-sm font-semibold text-rose-800 transition hover:bg-rose-50 active:scale-[0.99]"
                >
                  Clear
                </button>
                <Link
                  href="/forge"
                  className="rounded-xl bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 active:scale-[0.99]"
                >
                  Open Forge
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur">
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
      </div>
    </main>
  );
}
