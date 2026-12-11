'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { coursesData } from '@/lib/courses';
import { buildWhatsAppEnquiryUrl } from '@/lib/whatsapp';

interface VideoItem {
  id: number;
  day: string;
  title: string;
  duration: string;
  topics: string[];
  thumbnail: string;
}

const boosterVideos: VideoItem[] = [
  {
    id: 1,
    day: 'Day 1',
    title: 'वर्णमाला, अनुस्वार नियम & व्याकरण पाया',
    duration: '35 mins',
    topics: ['वर्णमाला – Quick Revision', 'अनुस्वार नियम (Pronunciation & Writing)', 'Common grammatical mistakes'],
    thumbnail: '/images/video-1.jpeg',
  },
  {
    id: 2,
    day: 'Day 1',
    title: 'अव्यय & शब्दरूप – Easy Learning Tricks',
    duration: '40 mins',
    topics: ['अव्यय – Most repeated exam words', 'शब्दरूप – Memory tricks & declension tables', 'Day 1 Practice Worksheet & Online MCQ Test'],
    thumbnail: '/images/video-2.jpeg',
  },
  {
    id: 3,
    day: 'Day 2',
    title: 'धातुरूप & सन्धि – High-Scoring Concepts',
    duration: '45 mins',
    topics: ['धातुरूप – Tenses, conjugations and tables', 'सन्धि – Core identification rules with examples', 'Board question patterns'],
    thumbnail: '/images/video-3.jpeg',
  },
  {
    id: 4,
    day: 'Day 2',
    title: 'वाक्यरचना & Board Pattern Final Practice',
    duration: '50 mins',
    topics: ['वाक्यरचना – Sentence construction guidelines', 'High-weightage Board exam questions', 'Final Comprehensive Online Test'],
    thumbnail: '/images/video-4.jpeg',
  },
];

export default function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const course = coursesData.find((c) => c.id === resolvedParams.id) || coursesData[0];
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openVideoId, setOpenVideoId] = useState<number | null>(null);

  const toggleVideo = (id: number) => {
    setOpenVideoId((prev) => (prev === id ? null : id));
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-red-700 text-lg font-bold text-white shadow-xs">
              म
            </span>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900">MYBOLI</span>
              <span className="ml-1 text-xs text-slate-500 font-medium">Coaching Classes • Akola</span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs font-semibold text-slate-600 hover:text-red-700 transition"
            >
              ← Back to Home
            </Link>
            <a
              href="#enroll"
              className="rounded-md bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 transition shadow-xs"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </header>

      {/* Course Hero Banner */}
      <div className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700 border border-red-200">
                  {course.category}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {course.code}
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-1 text-base font-semibold text-red-700">
                {course.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 max-w-2xl">
                Join the MYBOLI 2-Day Sanskrit Booster and learn important grammar concepts, understand exam-oriented questions, and practise essential topics with easy explanations.
              </p>

              {/* Meta Specs */}
              <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-700">
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-200">
                  <span className="text-slate-400">Duration:</span>
                  <span className="font-bold text-slate-900">2 Days (4 Video Lessons)</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-200">
                  <span className="text-slate-400">Format:</span>
                  <span className="font-bold text-slate-900">Recorded Videos + PDF Notes + Online Tests</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-200">
                  <span className="text-slate-400">Target:</span>
                  <span className="font-bold text-slate-900">Classes 8, 9 & 10 (SSC Board)</span>
                </div>
              </div>

              <div className="mt-5 text-xs font-bold text-slate-800 bg-amber-50 border border-amber-200/80 px-3.5 py-2 rounded-md inline-block">
                ✨ Learn Smart. Practise More. Score Better!
              </div>
            </div>

            {/* Main Course Thumbnail */}
            <div className="relative overflow-hidden rounded-xl border border-slate-200 shadow-md bg-slate-900 aspect-video">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/images/sanskrit-booster.jpeg';
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content & Sidebar */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          {/* Main Left Content */}
          <div className="space-y-8">
            {/* What you get in this course */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                What You Get:
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  'Easy-to-understand video lessons (4 sessions)',
                  'Important Sanskrit grammar rules explained simply',
                  'Board exam-oriented practice questions',
                  'Comprehensive downloadable PDF notes',
                  'Practice quiz and online MCQ tests',
                  '26+ years of MYBOLI teaching expertise',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-xs font-medium text-slate-800"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700">
                      ✓
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Video Lessons: 1 Video Per Row Dropdown List with Small Thumbnails */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-xs font-semibold text-red-700">
                    Course curriculum
                  </span>
                  <h2 className="text-base font-bold text-slate-900 mt-0.5">
                    Video Lessons (4 Sessions)
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  Click to expand topics
                </span>
              </div>

              {/* Stacked 1 Video Per Row List */}
              <div className="mt-4 divide-y divide-slate-100">
                {boosterVideos.map((vid) => {
                  const isOpen = openVideoId === vid.id;
                  return (
                    <div key={vid.id} className="py-3 first:pt-0 last:pb-0">
                      {/* Row Item with Small Thumbnail on Left */}
                      <div
                        onClick={() => toggleVideo(vid.id)}
                        className="group flex cursor-pointer items-center justify-between gap-3.5 rounded-lg p-2 transition hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          {/* Small Compact Video Thumbnail */}
                          <div className="relative aspect-video w-28 sm:w-36 shrink-0 overflow-hidden rounded-md bg-slate-900 shadow-2xs">
                            <img
                              src={vid.thumbnail}
                              alt={vid.title}
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={(e) => {
                                e.currentTarget.src = course.image;
                              }}
                            />
                            {/* Play Overlay */}
                            <div className="absolute inset-0 bg-black/35 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-red-700/90 text-white shadow-xs">
                                <span className="ml-0.5 text-[10px]">▶</span>
                              </div>
                            </div>
                            {/* Duration Badge */}
                            <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.2 font-mono text-[9px] text-white">
                              {vid.duration}
                            </span>
                          </div>

                          {/* Video Title & Meta */}
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                                {vid.day}
                              </span>
                              <span className="text-[11px] font-mono text-slate-400">
                                Lesson {vid.id}
                              </span>
                            </div>
                            <h3 className="text-xs sm:text-sm font-bold text-slate-900 mt-1 truncate group-hover:text-red-700 transition">
                              {vid.title}
                            </h3>
                          </div>
                        </div>

                        {/* Dropdown Chevron */}
                        <div className="flex items-center gap-1.5 shrink-0 text-slate-400">
                          <span className="text-[11px] font-medium hidden sm:inline">
                            {isOpen ? 'Close' : 'Details'}
                          </span>
                          <span className={`text-xs transition-transform duration-200 ${isOpen ? 'rotate-180 text-red-700' : ''}`}>
                            ▼
                          </span>
                        </div>
                      </div>

                      {/* Dropdown Content (Compact, No Extra Details) */}
                      {isOpen && (
                        <div className="ml-0 sm:ml-39.5 mt-2 rounded-md bg-slate-50 p-3 text-xs text-slate-700 border border-slate-200/80">
                          <span className="font-semibold text-slate-700 block mb-1 text-xs">
                            Topics covered:
                          </span>
                          <ul className="space-y-1 text-slate-600">
                            {vid.topics.map((t) => (
                              <li key={t} className="flex items-center gap-2">
                                <span className="text-red-700 font-bold">•</span>
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Learning Support & Materials */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
                  📄 Downloadable PDF Notes
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="text-red-700 font-bold">✓</span>
                    <span>वर्णमाला, अनुस्वार व व्याकरण नियम PDF</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-700 font-bold">✓</span>
                    <span>शब्दरूप & धातुरूप shortcut memory charts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-700 font-bold">✓</span>
                    <span>Day 1 & Day 2 Printable Practice Worksheets</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
                  📝 Tests & Self-Assessment
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="text-red-700 font-bold">✓</span>
                    <span>Day 1 Online MCQ Assessment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-700 font-bold">✓</span>
                    <span>Day 2 Board Pattern Practice Paper</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-700 font-bold">✓</span>
                    <span>Final Comprehensive Mock Test with instant score</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Application Box */}
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-xs font-semibold text-slate-700">
                Course summary
              </h3>

              <div className="mt-3 divide-y divide-slate-100 text-xs">
                <div className="py-2 flex justify-between">
                  <span className="text-slate-500">Course Code</span>
                  <span className="font-mono font-bold text-slate-900">{course.code}</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-500">Duration</span>
                  <span className="font-medium text-slate-900">2 Days (4 Video Lessons)</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-500">Content</span>
                  <span className="font-medium text-slate-900">Day 1 & Day 2 Grammar + Practice</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-500">Access Mode</span>
                  <span className="font-medium text-slate-900">Recorded Videos + Online Tests</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-500">Center</span>
                  <span className="font-medium text-slate-900">MYBOLI Classes, Akola</span>
                </div>
              </div>
            </div>

            {/* Direct Form */}
            <div id="enroll" className="rounded-xl border border-red-200 bg-white p-6 shadow-xs">
              <h3 className="text-base font-bold text-slate-900">
                Enroll in Sanskrit Booster
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Enter your details to register and get immediate access to all 4 video lessons and study materials.
              </p>

              <form
                className="mt-4 space-y-3.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const url = buildWhatsAppEnquiryUrl({
                    studentName,
                    phone,
                    studentClass,
                    courseName: course.title,
                  });
                  setSubmitted(true);
                  window.open(url, '_blank', 'noopener,noreferrer');
                }}
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Student / Parent Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-700 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    pattern="[0-9+() -]{10,}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-700 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Student's Standard / Class *
                  </label>
                  <select
                    required
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-700 transition"
                  >
                    <option value="" disabled>Select Class</option>
                    <option>Std. 8th</option>
                    <option>Std. 9th</option>
                    <option>Std. 10th (SSC Board)</option>
                    <option>Other / Enthusiast</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-red-700 py-2.5 text-xs font-semibold text-white hover:bg-red-800 transition mt-2 shadow-xs"
                >
                  Continue on WhatsApp →
                </button>

                {submitted && (
                  <div className="rounded-md bg-emerald-50 border border-emerald-200 p-2.5 text-center text-xs font-semibold text-emerald-800">
                    ✓ Received! The MYBOLI team will contact you with batch & access credentials.
                  </div>
                )}
              </form>
            </div>

            {/* Academic Guarantee */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
              <span className="font-bold text-slate-900 block mb-1">MYBOLI Coaching Classes</span>
              <p>Akola, Maharashtra • 26+ Years of Proven Teaching Excellence.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-xs text-slate-500 text-center">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="font-semibold text-slate-800">MYBOLI COACHING CLASSES</div>
          <div>Quality Education • Personal Attention • Better Results • Akola</div>
          <div>© {new Date().getFullYear()} All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
