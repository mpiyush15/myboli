'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SiteHeader() {
  const pathname = usePathname();
  const isCamp = pathname?.startsWith('/camp');

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-red-700 text-lg font-bold text-white">
            म
          </span>
          <div>
            <span className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              MYBOLI
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Coaching Classes · Akola
            </span>
          </div>
        </Link>

        {/* Desktop Page Navigation */}
        <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
          <Link
            href="/"
            className={`rounded-md px-3.5 py-2 text-sm font-semibold transition ${
              !isCamp
                ? 'bg-red-50 text-red-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            CBSE Sanskrit Crash Course
          </Link>
          <Link
            href="/camp"
            className={`rounded-md px-3.5 py-2 text-sm font-semibold transition ${
              isCamp
                ? 'bg-red-50 text-red-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            PRAYAS Level 2 Camp
          </Link>
        </nav>

        {/* Right Primary CTA */}
        <a
          href={isCamp ? '#register' : '#enroll'}
          className="shrink-0 rounded-md bg-red-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-800"
        >
          {isCamp ? 'Book seat' : 'Book admission'}
        </a>
      </div>

      {/* Mobile 1-Tap Programme Switcher */}
      <div className="border-t border-slate-100 bg-slate-50/80 px-4 py-2 md:hidden">
        <nav className="mx-auto grid max-w-6xl grid-cols-2 gap-2" aria-label="Mobile navigation">
          <Link
            href="/"
            className={`rounded-md px-2.5 py-1.5 text-center text-xs font-semibold transition ${
              !isCamp
                ? 'bg-red-700 text-white shadow-2xs'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            CBSE Crash Course
          </Link>
          <Link
            href="/camp"
            className={`rounded-md px-2.5 py-1.5 text-center text-xs font-semibold transition ${
              isCamp
                ? 'bg-red-700 text-white shadow-2xs'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            PRAYAS Level 2 Camp
          </Link>
        </nav>
      </div>
    </header>
  );
}
