import React, {useEffect, useState} from 'react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  Phone,
  Users,
} from 'lucide-react';
import {
  HERO_STUDY_TRACKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  STUDY_TRACK_TICKER_ITEMS,
  StudyTrackOption,
} from '../data/victoryData';

interface HeroSectionProps {
  onSelectTrackForDemo: (track: StudyTrackOption) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectTrackForDemo,
}) => {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    HERO_STUDY_TRACKS[1].id
  );
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % STUDY_TRACK_TICKER_ITEMS.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  const activeTrack =
    HERO_STUDY_TRACKS.find((t) => t.id === selectedTrackId) ??
    HERO_STUDY_TRACKS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0F172A] text-[#F8FAFC] bg-notebook-grid"
    >
      {/* Subtle Architectural Crest & Geometric Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-32 right-[-8%] w-[540px] h-[540px] rounded-full bg-[#059669]/10 blur-3xl" />
        <div className="absolute -bottom-40 left-[-6%] w-[460px] h-[460px] rounded-full bg-[#D97706]/10 blur-3xl" />

        {/* Subtle Geometric Compass & Crest Line Art */}
        <svg
          className="animate-crest-float absolute right-6 top-10 w-[420px] h-[420px] opacity-[0.07] hidden lg:block"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="170" stroke="#F8FAFC" strokeWidth="1" />
          <circle
            cx="200"
            cy="200"
            r="130"
            stroke="#D97706"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <path
            d="M200 40L325 92V196C325 276 270 342 200 368C130 342 75 276 75 196V92L200 40Z"
            stroke="#F8FAFC"
            strokeWidth="1.2"
          />
          <line x1="30" y1="200" x2="370" y2="200" stroke="#F8FAFC" strokeWidth="0.75" />
          <line x1="200" y1="30" x2="200" y2="370" stroke="#F8FAFC" strokeWidth="0.75" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Academic Positioning & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#FBBF24]">
              Pusta Main Road, Delhi{' '}
              <span className="text-slate-500 mx-1.5" aria-hidden="true">
                ·
              </span>{' '}
              Focused Academic Coaching
            </p>

            <h1 className="mt-4 font-editorial font-bold text-[#F8FAFC] leading-[1.12] tracking-tight text-balance text-[clamp(2.25rem,4vw,3.5rem)] max-w-2xl">
              Turn Classroom Clarity into Consistent Exam Results
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              At Victory Classes, every Class 6–12 student learns in small,
              disciplined batches with step-by-step concept mastery, weekly
              checked tests, and personal doubt-clearing support right on Pusta
              Main Road.
            </p>

            {/* Live Study Track Ticker */}
            <div
              className="mt-7 border border-slate-700/80 bg-slate-900/80 rounded-lg px-4 py-3 max-w-xl"
              aria-live="polite"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <ChevronRight
                    className="w-4 h-4 text-[#10B981] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs sm:text-sm text-slate-100 truncate">
                    {STUDY_TRACK_TICKER_ITEMS[tickerIndex]}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                  0{tickerIndex + 1}/0{STUDY_TRACK_TICKER_ITEMS.length}
                </span>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <span>Explore Batches</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-100 bg-slate-800/70 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
              >
                <Phone className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
            </div>

            {/* Quiet Academic Credibility Strip */}
            <div className="mt-8 pt-6 border-t border-slate-800/90 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span>CBSE &amp; ICSE School Curriculum</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>Offline Classroom Mentoring</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>Parent Progress Updates</span>
            </div>
          </div>

          {/* Right Column: Interactive Batch & Study Track Finder */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="w-full bg-white text-[#0F172A] rounded-xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <p className="font-mono text-xs font-medium text-[#059669]">
                      Interactive Track Preview
                    </p>
                    <h2 className="font-editorial text-xl font-bold text-[#0F172A] mt-0.5">
                      Batch &amp; Study Track Finder
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
                    {activeTrack.batchCode}
                  </span>
                </div>

                {/* Grade Selector Segmented Buttons */}
                <div
                  role="tablist"
                  aria-label="Select Grade Level"
                  className="mt-4 grid grid-cols-2 gap-2"
                >
                  {HERO_STUDY_TRACKS.map((track) => {
                    const isSelected = track.id === activeTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedTrackId(track.id)}
                        className={`px-3 py-2.5 text-left rounded-lg border text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
                          isSelected
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0F172A]'
                        }`}
                      >
                        <span className="block truncate">{track.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Track Details */}
                <div className="mt-5 space-y-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F172A]">
                      {activeTrack.targetGrades}
                    </h3>
                    <span className="font-mono text-xs text-[#D97706] font-medium shrink-0">
                      {activeTrack.batchCap}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeTrack.focusSummary}
                  </p>

                  {/* Subjects Covered */}
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Subjects &amp; Scope
                    </p>
                    <ul className="space-y-1.5">
                      {activeTrack.subjects.map((sub) => (
                        <li
                          key={sub}
                          className="flex items-start gap-2 text-sm text-slate-800"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Test Cadence & Timings */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                    <div className="bg-[#F8FAFC] rounded-lg p-3 border border-slate-200/80">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                        <FileCheck2
                          className="w-3.5 h-3.5 text-[#059669]"
                          aria-hidden="true"
                        />
                        <span>Test Frequency</span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-[#0F172A] leading-snug">
                        {activeTrack.testFrequency}
                      </p>
                    </div>
                    <div className="bg-[#F8FAFC] rounded-lg p-3 border border-slate-200/80">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                        <CalendarClock
                          className="w-3.5 h-3.5 text-[#D97706]"
                          aria-hidden="true"
                        />
                        <span>Batch Timings</span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-[#0F172A] leading-snug">
                        {activeTrack.timings}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Track Action */}
              <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Users className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  <span>Free 2-Day Demo</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectTrackForDemo(activeTrack)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                >
                  <span>Book Demo for Track</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
