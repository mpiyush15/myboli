'use client';

import { useState } from 'react';
import Link from 'next/link';
import { buildWhatsAppEnquiryUrl, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/lib/whatsapp';

const posters = [
  {
    id: 'poster-1',
    label: 'Course Brochure',
    src: '/images/cbse-crash-poster-1.jpeg',
    alt: 'MYBOLI Coaching Classes — CBSE Class 10 Online Sanskrit Crash Course 2026-27 (45 Days: 15 Dec to 30 Jan)',
  },
  {
    id: 'poster-2',
    label: 'Course Highlights',
    src: '/images/cbse-crash-poster-2.jpeg',
    alt: 'MYBOLI Coaching Classes — CBSE Class 10 Online Sanskrit Crash Course Coverage and Inclusions',
  },
];

const syllabusPillars = [
  {
    index: '01',
    sanskrit: 'व्याकरणम्',
    title: 'Grammar',
    summary: 'Master every high-scoring grammar topic with clear rules, structured shortcuts, and daily guided practice.',
    points: [
      'Step-by-step explanation of CBSE Class 10 grammar topics',
      'Common mistake correction and accuracy drills',
      'Chapter-wise practice worksheets with solutions',
    ],
  },
  {
    index: '02',
    sanskrit: 'रचनात्मक लेखनम्',
    title: 'Writing skills',
    summary: 'Learn the exact board-oriented writing formats and framing techniques expected by CBSE examiners.',
    points: [
      'Board-standard formats for letters, picture descriptions, and compositions',
      'Structured vocabulary and sentence construction practice',
      'Guided evaluation to improve presentation and avoid mark deductions',
    ],
  },
  {
    index: '03',
    sanskrit: 'पद्यांश',
    title: 'Poetry & textbook',
    summary: 'Build clear understanding of every verse with line-by-line explanations, meanings, and exam Q&A practice.',
    points: [
      'Complete explanation of verses and chapter context',
      'High-probability board questions and model answers',
      'Quick revision notes for fast pre-exam recall',
    ],
  },
];

const inclusions = [
  {
    title: 'Live Interactive Online Classes',
    desc: 'Direct concept clarity with experienced faculty and real-time doubt solving.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Recorded Video Lectures',
    desc: 'Full access to class recordings so students can revise anytime at their own pace.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'PDF Notes & Study Material',
    desc: 'Well-organized chapter-wise PDF notes and printable practice worksheets.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'Complete Grammar Practice',
    desc: 'Thorough coverage of high-scoring व्याकरणम् topics with structured exercises.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: 'Board-Oriented Writing Skills',
    desc: 'Dedicated रचनात्मक लेखनम् practice tailored to CBSE board exam expectations.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: 'Detailed Poetry Explanation',
    desc: 'Clear पद्यांश explanation, question-answer framing, and important exam verses.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
      </svg>
    ),
  },
  {
    title: 'Board Pattern Model Papers',
    desc: 'Practice with important questions and full CBSE board pattern model papers.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Regular Timed Mock Tests',
    desc: 'Weekly practice tests with structured evaluation and personal feedback.',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const roadmapPhases = [
  {
    phase: 'Phase 01',
    dates: '15 Dec – 26 Dec',
    title: 'Grammar Foundations (व्याकरणम्)',
    detail: 'Core syllabus grammar rules, high-weightage topics, worksheet drills, and Unit Test 1.',
  },
  {
    phase: 'Phase 02',
    dates: '27 Dec – 07 Jan',
    title: 'Writing Skills (रचनात्मक लेखनम्)',
    detail: 'Board formats, guided answer framing, composition practice, and Unit Test 2.',
  },
  {
    phase: 'Phase 03',
    dates: '08 Jan – 19 Jan',
    title: 'Poetry & Literature (पद्यांश)',
    detail: 'Detailed explanation of verses, Q&A practice, revision PDFs, and Unit Test 3.',
  },
  {
    phase: 'Phase 04',
    dates: '20 Jan – 30 Jan',
    title: 'Board Pattern Mock Tests & Revision',
    detail: 'Full-length CBSE model papers, timed evaluation, feedback, and final score strategy.',
  },
];

export default function CbseCrashCoursePage() {
  const [activePoster, setActivePoster] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentClass, setStudentClass] = useState('CBSE Class 10');
  const [schoolOrCity, setSchoolOrCity] = useState('');
  const [preferredContact, setPreferredContact] = useState('WhatsApp');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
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

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#syllabus" className="transition hover:text-red-700">
              Syllabus
            </a>
            <a href="#included" className="transition hover:text-red-700">
              What you get
            </a>
            <a href="#roadmap" className="transition hover:text-red-700">
              45-day plan
            </a>
          </nav>

          <a
            href="#enroll"
            className="rounded-md bg-red-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-800"
          >
            Book Admission
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            {/* Left Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-red-700" />
                <span>CBSE Class 10 · Online Crash Course 2026–27</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Sanskrit Crash Course
                <span className="mt-1 block text-red-700">Complete Board Exam Preparation</span>
              </h1>

              <p className="mt-3 text-base font-semibold tracking-wide text-slate-800 sm:text-lg">
                व्याकरणम् · रचनात्मक लेखनम् · पद्यांश
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                A structured 45-day online programme built for CBSE Class 10 students aiming for top marks. Clear every grammar concept, practise exact board writing formats, and revise with recorded lectures and weekly mock tests.
              </p>

              {/* Key Facts Grid */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="text-xs font-medium text-slate-500">
                    Duration
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">45 Days</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="text-xs font-medium text-slate-500">
                    Batch dates
                  </div>
                  <div className="mt-1 text-sm font-bold text-red-700">15 Dec – 30 Jan</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="text-xs font-medium text-slate-500">
                    Format
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">Live + Recorded</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="text-xs font-medium text-slate-500">
                    Exam focus
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">Target 100/100</div>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#enroll"
                  className="rounded-md bg-red-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
                >
                  Book Your Admission Now
                </a>
                <a
                  href="#syllabus"
                  className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Explore Syllabus
                </a>
              </div>

              {/* Trust line */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
                <span>
                  <strong className="font-semibold text-slate-800">Limited Seats</strong> per batch for personal attention
                </span>
                <span className="hidden text-slate-300 sm:inline">|</span>
                <span>
                  <strong className="font-semibold text-slate-800">26+ Years</strong> of MYBOLI teaching experience
                </span>
              </div>
            </div>

            {/* Right Column: Official Posters Viewer */}
            <div className="mx-auto w-full max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div
                  onClick={() => setLightboxSrc(posters[activePoster].src)}
                  className="group relative cursor-zoom-in overflow-hidden rounded-lg border border-slate-200 bg-white"
                >
                  <img
                    src={posters[activePoster].src}
                    alt={posters[activePoster].alt}
                    className="mx-auto max-h-[460px] w-full object-contain"
                  />
                  <span className="absolute bottom-2.5 right-2.5 rounded bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 transition group-hover:bg-slate-900">
                    Click to view full size
                  </span>
                </div>

                {/* Switch between the two official posters */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {posters.map((poster, idx) => (
                    <button
                      key={poster.id}
                      type="button"
                      onClick={() => setActivePoster(idx)}
                      className={`rounded-md border px-3 py-2 text-xs font-semibold transition ${
                        activePoster === idx
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      {poster.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Syllabus Coverage (3 Pillars) */}
      <section id="syllabus" className="border-b border-slate-200 bg-slate-50/70 py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold text-red-700">
              Course coverage
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Three Pillars of CBSE Class 10 Sanskrit
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Every session is structured directly around the CBSE Board exam syllabus so students know what to study and how to write full-scoring answers.
            </p>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {syllabusPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-mono text-xs font-bold text-red-700">
                      {pillar.index}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {pillar.title}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    {pillar.sanskrit}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {pillar.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-0.5 text-red-700 font-bold">–</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Students Will Get */}
      <section id="included" className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold text-red-700">
                What students will get
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Learn · Practise · Revise · Excel
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Everything a student needs for calm, complete preparation—without juggling scattered notes or guesswork.
              </p>
            </div>
            <div className="text-xs font-semibold text-slate-500">
              CBSE Board Examination 2026–27
            </div>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {inclusions.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50/40 p-5 transition hover:border-slate-300 hover:bg-white"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-red-700">
                  {item.icon}
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 45-Day Study Roadmap + Visual Brochure Showcase */}
      <section id="roadmap" className="border-b border-slate-200 bg-slate-50/70 py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <span className="text-xs font-semibold text-red-700">
                45-day study plan
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Structured Timetable: 15 Dec to 30 Jan
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                A clear step-by-step pace designed to finish the full syllabus comfortably well before board exams begin.
              </p>

              <div className="mt-7 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                {roadmapPhases.map((step) => (
                  <div key={step.phase} className="grid gap-2 p-5 sm:grid-cols-[150px_1fr] sm:gap-5">
                    <div>
                      <span className="font-mono text-xs font-semibold text-red-700">
                        {step.phase}
                      </span>
                      <div className="mt-0.5 text-xs font-semibold text-slate-900">
                        {step.dates}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary Official Poster Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Official Course Overview
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  2026–27
                </span>
              </div>
              <div
                onClick={() => setLightboxSrc('/images/cbse-crash-poster-2.jpeg')}
                className="cursor-zoom-in overflow-hidden rounded-lg border border-slate-200 bg-slate-50"
              >
                <img
                  src="/images/cbse-crash-poster-2.jpeg"
                  alt="MYBOLI CBSE Class 10 Online Sanskrit Crash Course Highlights Poster"
                  className="w-full object-contain"
                />
              </div>
              <p className="mt-3 text-center text-[11px] text-slate-500">
                Tap poster to inspect full course overview
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Admission & Registration Section */}
      <section id="enroll" className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Left: Clean Institutional Summary */}
            <div>
              <span className="text-xs font-semibold text-red-700">
                Online admissions open
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Book Your Admission
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Limited seats are available in the 15 Dec – 30 Jan online batch to ensure every student receives individual attention and regular test feedback.
              </p>

              {/* Key-Value Table */}
              <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60">
                <div className="border-b border-slate-200 bg-slate-100/70 px-4 py-2.5 text-xs font-semibold text-slate-700">
                  Programme details
                </div>
                <dl className="divide-y divide-slate-200/80 px-4 text-xs">
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Course Code</dt>
                    <dd className="font-mono font-bold text-slate-900">MB-CBSE-10</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Board & Class</dt>
                    <dd className="font-semibold text-slate-900">CBSE · Class 10 (2026–27)</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Duration</dt>
                    <dd className="font-semibold text-slate-900">45 Days</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Schedule</dt>
                    <dd className="font-semibold text-red-700">15 December – 30 January</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Mode</dt>
                    <dd className="font-semibold text-slate-900">Live Online + Recorded Videos</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Study Material</dt>
                    <dd className="font-semibold text-slate-900">PDF Notes, Worksheets & Mock Tests</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-slate-500">Admission Status</dt>
                    <dd className="font-semibold text-emerald-700">Open (Limited Seats)</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
                <div className="font-semibold text-slate-900">
                  MYBOLI Coaching Classes, Akola
                </div>
                <p className="mt-1 leading-relaxed">
                  Learn with Confidence, Perform with Excellence. Fill the form to continue directly on WhatsApp, or reach out at{' '}
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="font-semibold text-slate-900 underline underline-offset-2 hover:text-red-700"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Right: Registration Form */}
            <form
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-6 sm:p-7"
              onSubmit={(e) => {
                e.preventDefault();
                const url = buildWhatsAppEnquiryUrl({
                  studentName,
                  phone,
                  studentClass,
                  courseName: 'CBSE Class 10 — 45-Day Online Sanskrit Crash Course (15 Dec – 30 Jan)',
                  schoolOrCity,
                  preferredContact,
                });
                setWhatsappUrl(url);
                window.open(url, '_blank', 'noopener,noreferrer');
              }}
            >
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Student Registration / Admission Enquiry
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Fill in the details below to reserve your seat or request fee & batch timing details.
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
                      Current Class *
                    </label>
                    <select
                      required
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition focus:border-red-700 sm:text-sm"
                    >
                      <option value="CBSE Class 10">CBSE Class 10 (2026–27)</option>
                      <option value="CBSE Class 9">CBSE Class 9</option>
                      <option value="CBSE Class 8">CBSE Class 8</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      School Name / City
                    </label>
                    <input
                      type="text"
                      value={schoolOrCity}
                      onChange={(e) => setSchoolOrCity(e.target.value)}
                      placeholder="e.g. Delhi Public School, Akola"
                      className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition focus:border-red-700 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Selected Course
                  </label>
                  <input
                    readOnly
                    value="CBSE Class 10 — 45-Day Online Sanskrit Crash Course (15 Dec – 30 Jan)"
                    className="w-full rounded-md border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Preferred Contact Method
                  </label>
                  <select
                    value={preferredContact}
                    onChange={(e) => setPreferredContact(e.target.value)}
                    className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition focus:border-red-700 sm:text-sm"
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Phone Call">Phone Call</option>
                    <option value="Both Call & WhatsApp">Both Call & WhatsApp</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-md bg-red-700 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
                >
                  Continue on WhatsApp →
                </button>

                {whatsappUrl && (
                  <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3.5 text-center text-xs font-medium text-emerald-800">
                    <p>
                      WhatsApp opened with your enquiry details. Tap <strong>Send</strong> in WhatsApp to complete your registration.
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
                  Clicking submit opens WhatsApp with your filled form details ready to send.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-8 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="font-semibold text-slate-800">
            MYBOLI COACHING CLASSES
          </div>
          <div>
            Learn with Confidence, Perform with Excellence · Akola
          </div>
          <div>
            © {new Date().getFullYear()} MYBOLI. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Full-Resolution Poster Inspection */}
      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-2xl overflow-hidden rounded-xl bg-white p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-xs font-bold text-white transition hover:bg-slate-900"
              aria-label="Close poster view"
            >
              ✕
            </button>
            <img
              src={lightboxSrc}
              alt="MYBOLI Official Course Poster"
              className="max-h-[86vh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </main>
  );
}
