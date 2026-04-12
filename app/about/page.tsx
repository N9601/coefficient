import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-transparent px-4 py-10">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <section className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-md backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-blue-600">About</p>
              <h1 className="mt-1 text-3xl font-semibold text-gray-900">Coefficient</h1>
              <p className="mt-2 text-sm text-gray-600">
                A modern vocabulary app with short, satisfying practice loops.
              </p>
            </div>
            <Link
              href="/home"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white/80 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-gray-200 bg-white/80 p-8 shadow-xl backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Built by</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-gray-900">
              G Nandakishore Reddy
            </h2>
            <p className="mt-3 max-w-xl text-sm text-gray-600">
              Coefficient is designed to feel clicky, smooth, and practical: recognition, recall, then real usage.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://github.com/N9601"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-black active:scale-[0.99]"
              >
                <ArrowUpRight className="h-4 w-4" />
                Portfolio (GitHub)
              </a>
              <Link
                href="/activities"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 active:scale-[0.99]"
              >
                <Sparkles className="h-4 w-4 text-blue-700" />
                Explore Activities
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">References</p>
            <p className="mt-2 text-sm text-gray-600">
              Inspired by premium SaaS layouts: clean surfaces, soft shadows, and confident spacing.
            </p>
            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-slate-950 to-slate-900 p-5 text-white shadow-md">
                <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Example</p>
                <p className="mt-2 text-2xl font-semibold">Explore the workspace the way it was meant to be used.</p>
                <p className="mt-2 text-sm text-white/70">
                  A crisp hero container with clear calls to action.
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Image src="/coefficient-mark.svg" alt="" width={28} height={28} />
                    <p className="text-sm font-semibold text-gray-900">Coefficient</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>About</span>
                    <span>Portfolio</span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-600">A simple topbar/footer style for fast navigation.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
