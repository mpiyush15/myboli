'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { coursesData, uspsData } from '@/lib/courses';
import { buildWhatsAppEnquiryUrl } from '@/lib/whatsapp';

const heroBanners = [
  {
    id: 1,
    image: '/images/hero-banner-1.jpeg',
    alt: 'MYBOLI Coaching Classes Academic Banner 1',
  },
  {
    id: 2,
    image: '/images/hero-banner-2.jpeg',
    alt: 'MYBOLI Coaching Classes Academic Banner 2',
  },
];

export default function MyboliLandingPage() {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [selectedCourse, setSelectedCourse] = useState(coursesData[0].title);
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Auto-advance banner every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % heroBanners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + heroBanners.length) % heroBanners.length);
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Main Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-red-700 text-lg font-bold text-white shadow-xs">
              म
            </span>
            <div>
              <span className="text-lg font-black tracking-tight text-slate-900">MYBOLI</span>
              <span className="block text-[11px] font-medium text-slate-500">
                Coaching Classes · Akola
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#course" className="hover:text-red-700 transition">Courses</a>
            <Link href="/cbse-sanskrit-crash-course" className="hover:text-red-700 transition">CBSE Crash Course</Link>
            <a href="#why-myboli" className="hover:text-red-700 transition">Why MYBOLI</a>
            <a href="#enquiry" className="hover:text-red-700 transition">Admissions</a>
          </nav>

          <a
            href="#enquiry"
            className="rounded-md bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 transition"
          >
            Enquire Now
          </a>
        </div>
      </header>

      {/* Full Width Edge-to-Edge Hero Banner - Dynamically Fitted to Viewport */}
      <section className="relative w-full overflow-hidden bg-stone-950 border-b border-slate-200">
        {/* Banner Slider Container - Scales dynamically to fit any screen without clipping */}
        <div className="relative w-full aspect-[16/9] max-h-[calc(100vh-120px)] min-h-[220px] flex items-center justify-center overflow-hidden">
          {heroBanners.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-in-out ${
                index === currentBanner ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={banner.image}
                alt={banner.alt}
                className="w-full h-full object-contain object-center"
              />
            </div>
          ))}

          {/* Slider Navigation Arrows - Touch & Mobile Friendly */}
          <button
            type="button"
            onClick={prevBanner}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/80 transition text-lg sm:text-2xl font-light shadow-md"
            aria-label="Previous banner"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={nextBanner}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/80 transition text-lg sm:text-2xl font-light shadow-md"
            aria-label="Next banner"
          >
            ›
          </button>

          {/* Slider Dots */}
          <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2">
            {heroBanners.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentBanner(idx)}
                className={`h-1.5 sm:h-2 rounded-full transition-all ${
                  idx === currentBanner ? 'w-6 sm:w-8 bg-red-600' : 'w-1.5 sm:w-2 bg-white/70 hover:bg-white'
                }`}
                aria-label={`Go to banner ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Highlights & Academy Introduction (Clean Separate Section Below Banner) */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-700">
            <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
            <span>MYBOLI ACADEMY • 26+ Years of Proven Teaching Excellence</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Where Learning Becomes a Strong Foundation for Success!
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Quality Education • Personal Attention • Better Results • Specialised Sanskrit & Marathi coaching in Akola.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#enquiry"
              className="rounded-md bg-red-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-red-800 transition shadow-xs"
            >
              Enroll in Sanskrit Course
            </a>
            <a
              href="#course"
              className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              View Course Details ↓
            </a>
          </div>

          {/* 4 Feature Highlight Cards */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 text-left">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <span className="text-base">🎓</span>
              <div className="text-sm font-bold text-slate-900 mt-1">26+ Years Trust</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Akola's leading language coaching academy</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <span className="text-base">⏱</span>
              <div className="text-sm font-bold text-slate-900 mt-1">2-Day Booster</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Complete Sanskrit grammar in just 2 days</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <span className="text-base">📹</span>
              <div className="text-sm font-bold text-slate-900 mt-1">4 Video Lessons</div>
              <div className="text-[11px] text-slate-500 mt-0.5">वर्णमाला, शब्दरूप, धातुरूप & वाक्यरचना</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <span className="text-base">📄</span>
              <div className="text-sm font-bold text-slate-900 mt-1">PDFs & Quizzes</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Practice worksheets with online MCQ tests</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Centered Compact Grid */}
      <section id="course" className="border-b border-slate-200 py-14 bg-white">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center max-w-xl mx-auto mb-9">
            <span className="text-xs font-semibold text-red-700">
              Academic courses
            </span>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl mt-0.5">
              Courses Offered
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Select a programme to inspect full syllabus, schedule, and enrollment details
            </p>
          </div>

          {/* Centered Compact Grid Cards */}
          <div className="flex flex-wrap justify-center gap-6">
            {coursesData.map((item) => (
              <div
                key={item.id}
                className="group flex w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:border-red-600 hover:shadow-md"
              >
                <div>
                  {/* Compact Thumbnail */}
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Badges */}
                    <div className="absolute top-2 left-2">
                      <span className="rounded bg-slate-900/85 px-2 py-0.5 text-[10px] font-semibold text-white">
                        {item.badge}
                      </span>
                    </div>

                    <div className="absolute top-2 right-2">
                      <span className="rounded bg-red-700/90 px-2 py-0.5 font-mono text-[9px] font-bold text-white">
                        {item.code}
                      </span>
                    </div>
                  </div>

                  {/* Compact Card Body */}
                  <div className="p-4 pb-0">
                    <span className="block text-[11px] font-semibold text-red-700">
                      {item.category}
                    </span>

                    <h3 className="mt-0.5 text-base font-bold text-slate-900 transition group-hover:text-red-700">
                      {item.title}
                    </h3>

                    <p className="mt-0.5 text-xs font-medium text-slate-600">
                      {item.subtitle}
                    </p>

                    {/* Quick Meta Pills */}
                    <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                      {item.quickMeta.map((meta) => (
                        <span
                          key={meta}
                          className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700"
                        >
                          {meta}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Link Button */}
                <div className="p-4">
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[11px] font-semibold text-slate-500">
                      {item.targetClasses}
                    </span>

                    <Link
                      href={item.href}
                      className="rounded-md bg-red-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-800"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MYBOLI (USPs from myboli.txt) */}
      <section id="why-myboli" className="border-b border-slate-200 py-14 bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold text-red-700">
              Our USP
            </span>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl mt-1">
              Why MYBOLI Coaching Classes?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              MYBOLI – 26 Years of Trust, Learning & Excellence!
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {uspsData.map((usp) => (
              <div
                key={usp.id}
                className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-slate-300"
              >
                <div className="text-xs font-mono font-bold text-red-700">0{usp.id}</div>
                <h3 className="text-sm font-bold text-slate-900 mt-1.5">
                  {usp.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {usp.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Enquiry Form */}
      <section id="enquiry" className="py-16 bg-white">
        <div className="mx-auto max-w-xl px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Admission & Course Enquiry
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
              Submit your details to enroll in the 2-Day Sanskrit Booster Course. Our team will contact you.
            </p>
          </div>

          <form
            className="rounded-xl border border-slate-200 bg-slate-50/50 p-6 sm:p-7 shadow-xs"
            onSubmit={(e) => {
              e.preventDefault();
              const url = buildWhatsAppEnquiryUrl({
                studentName,
                phone,
                studentClass,
                courseName: selectedCourse,
              });
              setSubmitted(true);
              window.open(url, '_blank', 'noopener,noreferrer');
            }}
          >
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Parent / Student Name *
                </label>
                <input
                  required
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 outline-none focus:border-red-700 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Mobile Number *
                </label>
                <input
                  required
                  type="tel"
                  pattern="[0-9+() -]{10,}"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 outline-none focus:border-red-700 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Course Selected *
                </label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base sm:text-sm font-medium text-slate-900 outline-none focus:border-red-700 transition"
                >
                  {coursesData.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title} ({c.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Student's Standard / Class *
                </label>
                <select
                  required
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 outline-none focus:border-red-700 transition"
                >
                  <option value="" disabled>Select Standard</option>
                  <option>Std. 8th</option>
                  <option>Std. 9th</option>
                  <option>Std. 10th (SSC Board)</option>
                  <option>CBSE Class 10</option>
                  <option>Other / Enthusiast</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-red-700 py-3 text-sm font-semibold text-white hover:bg-red-800 transition mt-2 shadow-xs"
              >
                Continue on WhatsApp →
              </button>

              {submitted && (
                <div className="rounded-md bg-emerald-50 border border-emerald-200 p-3 text-center text-xs font-medium text-emerald-800">
                  Thank you! Your enquiry has been received. The MYBOLI team will contact you shortly.
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="font-semibold text-slate-800">
            MYBOLI COACHING CLASSES
          </div>
          <div>
            Quality Education • Personal Attention • Better Results • Akola
          </div>
          <div>
            © {new Date().getFullYear()} MYBOLI. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
