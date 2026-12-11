'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const STORAGE_KEY = 'myboli_cbse_crash_course_popup_ts';
const COOLDOWN_MS = 10 * 60 * 1000; // 10 minutes

export default function CrashCoursePopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Only show the CBSE Crash Course popup on the main page, not on the SSC PRAYAS Camp page
    if (pathname?.startsWith('/camp')) {
      return;
    }

    try {
      const now = Date.now();
      const lastShownRaw = window.localStorage.getItem(STORAGE_KEY);
      const lastShown = lastShownRaw ? Number(lastShownRaw) : 0;

      if (!lastShown || Number.isNaN(lastShown) || now - lastShown >= COOLDOWN_MS) {
        window.localStorage.setItem(STORAGE_KEY, String(now));
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CBSE Class 10 Online Sanskrit Crash Course"
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-[420px] flex-col overflow-hidden rounded-xl bg-white p-2 shadow-2xl"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close popup"
          className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-xs font-bold text-white shadow-sm transition hover:bg-slate-900"
        >
          ✕
        </button>

        <Link
          href="/#enroll"
          onClick={() => setOpen(false)}
          className="block overflow-hidden rounded-lg"
        >
          <img
            src="/images/cbse-crash-poster-1.jpeg"
            alt="MYBOLI Coaching Classes — CBSE Class 10 Online Sanskrit Crash Course 2026–27"
            className="max-h-[76vh] w-full rounded-lg object-contain"
          />
        </Link>

        <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-0.5">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Dismiss
          </button>
          <Link
            href="/#enroll"
            onClick={() => setOpen(false)}
            className="rounded-md bg-red-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-800"
          >
            Book admission →
          </Link>
        </div>
      </div>
    </div>
  );
}
