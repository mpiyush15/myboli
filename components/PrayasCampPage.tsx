'use client';

import { useState } from 'react';
import SiteHeader from '@/components/SiteHeader';
import { buildCampWhatsAppUrl, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/lib/whatsapp';

const campHighlights = [
  {
    index: '01',
    title: 'Board की Rewritten Answer Sheets',
    desc: 'Study real board-style rewritten answer sheets to see exactly how top-scoring students structure, underline, and present their papers.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    index: '02',
    title: 'Expert Faculty Guidance (Subject-wise)',
    desc: 'Direct, subject-wise mentorship from experienced MYBOLI teachers focusing on high-weightage SSC board exam concepts.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    index: '03',
    title: 'Special Doubt Session',
    desc: 'Dedicated time to clear tricky concepts, recurring errors, and subject-specific questions face-to-face with teachers.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    index: '04',
    title: 'Answer Writing & Presentation Tips',
    desc: 'Practical step-by-step techniques for neat presentation, time allocation, and examiner-friendly formatting to prevent unnecessary mark loss.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    index: '05',
    title: 'Confidence Boost for Board Exams',
    desc: 'Build a calm, disciplined exam mindset so students walk into their SSC Board exams prepared and stress-free.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    index: '06',
    title: 'Snacks Included (In-Person Camp)',
    desc: 'Refreshments and snacks are provided during both Sunday sessions at MYBOLI Coaching Classes so students stay energized and focused.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
];

const sundaySchedule = [
  {
    session: 'Session 01',
    date: 'Sunday, 13th December 2026',
    time: '2:00 PM – 5:00 PM',
    title: 'Board Answer Sheet Mastery & Subject-wise Strategy',
    points: [
      'Review of Board की rewritten answer sheets and marking scheme patterns',
      'Subject-wise guidance from expert MYBOLI faculty',
      'Answer writing structure, key points framing, and presentation checklist',
    ],
  },
  {
    session: 'Session 02',
    date: 'Sunday, 20th December 2026',
    time: '2:00 PM – 5:00 PM',
    title: 'Special Doubt Clearing & Board Exam Readiness',
    points: [
      'Dedicated special doubt session covering student-raised questions',
      'Time management strategy for 3-hour SSC Board question papers',
      'Final confidence-building roadmap for Mission SSC – 2027',
    ],
  },
];

export default function PrayasCampPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [medium, setMedium] = useState('SSC Semi-English / English Medium');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Shared Sticky Header */}
      <SiteHeader />

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            {/* Left Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-red-700" />
                <span>Mission SSC – 2027 · Level 2 Camp</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                PRAYAS — Level 2
                <span className="mt-1 block text-red-700">The Board Mastery Series</span>
              </h1>

              <p className="mt-3 text-base font-semibold tracking-wide text-slate-800 sm:text-lg">
                मध्य – रुक जाना नहीं...
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                A focused two-Sunday offline board mastery camp at MYBOLI Coaching Classes designed for SSC students. Learn directly from rewritten board answer sheets, sharpen answer presentation, clear key doubts, and build real board exam confidence.
              </p>

              {/* Key Facts Grid (Sentence-case card headers) */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="text-xs font-medium text-slate-500">
                    Dates
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">13 & 20 Dec</div>
                  <div className="text-[11px] text-slate-500">2026 (Sundays)</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="text-xs font-medium text-slate-500">
                    Time
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">2 PM – 5 PM</div>
                  <div className="text-[11px] text-slate-500">3 hrs / Sunday</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="text-xs font-medium text-slate-500">
                    Venue
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">MYBOLI Classes</div>
                  <div className="text-[11px] text-slate-500">Offline · Akola</div>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5">
                  <div className="text-xs font-medium text-amber-900">
                    Early-bird fee
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-sm font-extrabold text-red-700">₹1,000</span>
                    <span className="text-[11px] text-slate-400 line-through">₹1,500</span>
                  </div>
                  <div className="text-[11px] font-medium text-amber-800">By 11th Dec</div>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#register"
                  className="rounded-md bg-red-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
                >
                  Book your seat (₹1,000)
                </a>
                <a
                  href="#highlights"
                  className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  View camp highlights
                </a>
              </div>

              {/* Trust Strip */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
                <span>
                  <strong className="font-semibold text-slate-800">Save ₹500</strong> when you book by 11th December
                </span>
                <span className="hidden text-slate-300 sm:inline">|</span>
                <span>
                  <strong className="font-semibold text-slate-800">Snacks included</strong> on both Sundays
                </span>
              </div>
            </div>

            {/* Right Column: Official Camp Poster Frame */}
            <div className="mx-auto w-full max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div
                  onClick={() => setLightboxOpen(true)}
                  className="group relative cursor-zoom-in overflow-hidden rounded-lg border border-slate-200 bg-white"
                >
                  <img
                    src="/images/prayas-level-2-camp.jpeg"
                    alt="MYBOLI Coaching Classes — Mission SSC 2027 PRAYAS Level 2 Camp Poster"
                    className="mx-auto max-h-[480px] w-full object-contain"
                  />
                  <span className="absolute bottom-2.5 right-2.5 rounded bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 transition group-hover:bg-slate-900">
                    Click to view full size
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] text-slate-500">
                  <span>Official camp brochure</span>
                  <span className="font-semibold text-red-700">13th & 20th Dec 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Students Will Get (5 Core Highlights + Snacks) */}
      <section id="highlights" className="border-b border-slate-200 bg-slate-50/70 py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold text-red-700">
              Camp highlights
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              What Students Get in PRAYAS Level 2
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Every session is built around practical board-exam skills — helping students turn knowledge into higher marks on answer sheets.
            </p>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {campHighlights.map((item) => (
              <div
                key={item.index}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-slate-300"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-red-700">
                    {item.icon}
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-400">
                    {item.index}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-Sunday Schedule */}
      <section id="schedule" className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold text-red-700">
                Camp schedule
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Two Focused Sunday Sessions
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Scheduled on Sundays from 2:00 PM to 5:00 PM so regular school classes are never disturbed.
              </p>
            </div>
            <div className="text-xs font-semibold text-slate-500">
              Venue: MYBOLI Coaching Classes, Akola
            </div>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {sundaySchedule.map((day) => (
              <div
                key={day.session}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
                  <span className="font-mono text-xs font-bold text-red-700">
                    {day.session}
                  </span>
                  <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {day.time}
                  </span>
                </div>

                <div className="mt-4 text-xs font-semibold text-slate-500">
                  {day.date}
                </div>
                <h3 className="mt-1 text-lg font-bold text-slate-900">
                  {day.title}
                </h3>

                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  {day.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-red-700">–</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fees & Direct WhatsApp Registration */}
      <section id="register" className="bg-slate-50/70 py-14 sm:py-16">
        <div id="fees" className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Left: Fee Card + Summary Table */}
            <div>
              <span className="text-xs font-semibold text-red-700">
                Early-bird offer & details
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Reserve Your Camp Seat
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Confirm your seat before 11th December to avail the ₹500 early-bird discount. Both Sunday sessions include study guidance and snacks.
              </p>

              {/* Fee Comparison Highlight Box */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="text-xs font-medium text-slate-500">
                    Regular fees
                  </div>
                  <div className="mt-1.5 text-xl font-bold text-slate-400 line-through">
                    ₹1,500/-
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500">
                    After 11th December
                  </div>
                </div>
                <div className="rounded-xl border border-red-200 bg-white p-4">
                  <div className="text-xs font-semibold text-red-700">
                    Book by 11th Dec
                  </div>
                  <div className="mt-1.5 text-2xl font-extrabold text-slate-900">
                    ₹1,000/-
                  </div>
                  <div className="mt-1 text-[11px] font-semibold text-emerald-700">
                    Save ₹500 · Snacks included
                  </div>
                </div>
              </div>

              {/* Camp Summary Table */}
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="border-b border-slate-200 bg-slate-100/70 px-4 py-2.5 text-xs font-semibold text-slate-700">
                  Camp details
                </div>
                <dl className="divide-y divide-slate-200/80 px-4 text-xs">
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Programme</dt>
                    <dd className="font-semibold text-slate-900">PRAYAS Level 2 · Mission SSC–2027</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Dates</dt>
                    <dd className="font-semibold text-red-700">13th & 20th December 2026 (Sundays)</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Timing</dt>
                    <dd className="font-semibold text-slate-900">2:00 PM to 5:00 PM</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Venue</dt>
                    <dd className="font-semibold text-slate-900">MYBOLI Coaching Classes, Akola</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Refreshments</dt>
                    <dd className="font-semibold text-emerald-700">Snacks included</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Helpline / WhatsApp</dt>
                    <dd>
                      <a
                        href={`tel:+${WHATSAPP_NUMBER}`}
                        className="font-mono font-semibold text-slate-900 underline underline-offset-2 hover:text-red-700"
                      >
                        {WHATSAPP_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right: Direct WhatsApp Seat Booking Form */}
            <form
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7"
              onSubmit={(e) => {
                e.preventDefault();
                const url = buildCampWhatsAppUrl({
                  studentName,
                  phone,
                  schoolName,
                  medium,
                });
                setWhatsappUrl(url);
                window.open(url, '_blank', 'noopener,noreferrer');
              }}
            >
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Camp Seat Booking Form
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Enter student details and continue directly on WhatsApp to confirm your ₹1,000 early-bird seat.
                </p>
              </div>

              <div className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Student Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Enter student full name"
                      className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition focus:border-red-700 sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Parent / Student Mobile *
                    </label>
                    <input
                      required
                      type="tel"
                      pattern="[0-9+() -]{10,}"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit WhatsApp / Mobile"
                      className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition focus:border-red-700 sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      School Name
                    </label>
                    <input
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="Enter school name"
                      className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition focus:border-red-700 sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Medium / Board
                    </label>
                    <select
                      value={medium}
                      onChange={(e) => setMedium(e.target.value)}
                      className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition focus:border-red-700 sm:text-sm"
                    >
                      <option value="SSC Semi-English / English Medium">SSC Semi-English / English Medium</option>
                      <option value="SSC Marathi Medium">SSC Marathi Medium</option>
                      <option value="Other Board">Other Board</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Selected Camp
                  </label>
                  <input
                    readOnly
                    value="Mission SSC – 2027 · PRAYAS Level 2 (13th & 20th Dec 2026)"
                    className="w-full rounded-md border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-md bg-red-700 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
                >
                  Book Seat on WhatsApp →
                </button>

                {whatsappUrl && (
                  <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3.5 text-center text-xs font-medium text-emerald-800">
                    <p>
                      WhatsApp opened with your PRAYAS Level 2 seat booking details. Tap <strong>Send</strong> in WhatsApp to confirm.
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-semibold text-emerald-900 underline underline-offset-2"
                    >
                      Didn&apos;t open? Click here to open WhatsApp
                    </a>
                  </div>
                )}

                <p className="text-center text-[11px] text-slate-500">
                  Clicking submit opens WhatsApp with your filled details ready to send to {WHATSAPP_DISPLAY}.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="font-semibold text-slate-800">
            MYBOLI COACHING CLASSES · Est. 2000
          </div>
          <div>
            Mission SSC – 2027 · PRAYAS Level 2 · Akola
          </div>
          <div>
            © {new Date().getFullYear()} MYBOLI. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Poster Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-2xl overflow-hidden rounded-xl bg-white p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-xs font-bold text-white transition hover:bg-slate-900"
              aria-label="Close poster view"
            >
              ✕
            </button>
            <img
              src="/images/prayas-level-2-camp.jpeg"
              alt="MYBOLI Mission SSC 2027 PRAYAS Level 2 Official Poster"
              className="max-h-[86vh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </main>
  );
}
