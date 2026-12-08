import React from 'react';
import {CalendarCheck, MapPin, Phone} from 'lucide-react';
import {
  CAMPUS_ADDRESS,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROGRAMS_LIST,
} from '../data/victoryData';
import {VictoryLogo} from './VictoryLogo';

interface FooterAndMobileBarProps {
  onBookDemoClick: () => void;
}

export const FooterAndMobileBar: React.FC<FooterAndMobileBarProps> = ({
  onBookDemoClick,
}) => {
  return (
    <>
      <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800 pb-24 md:pb-12 pt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
            {/* Brand & Location Summary */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <VictoryLogo className="w-9 h-9 shrink-0" variant="light" />
                <span className="font-editorial text-xl font-bold text-white">
                  Victory Classes
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
                Disciplined, small-batch academic and board exam coaching for
                Class 6–12 students. Concept clarity first, backed by weekly
                evaluated tests and personal doubt sessions.
              </p>
              <div className="mt-5 space-y-2 text-sm">
                <p className="flex items-center gap-2 text-slate-200">
                  <MapPin
                    className="w-4 h-4 text-[#10B981] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{CAMPUS_ADDRESS}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone
                    className="w-4 h-4 text-[#FBBF24] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={PHONE_HREF}
                    className="font-mono font-semibold text-white hover:text-emerald-400 transition-colors"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Quick Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="#programs"
                    className="hover:text-white transition-colors"
                  >
                    Academic Programs
                  </a>
                </li>
                <li>
                  <a
                    href="#schedule"
                    className="hover:text-white transition-colors"
                  >
                    Batch Timings &amp; Schedule
                  </a>
                </li>
                <li>
                  <a
                    href="#methodology"
                    className="hover:text-white transition-colors"
                  >
                    Teaching System
                  </a>
                </li>
                <li>
                  <a
                    href="#reviews"
                    className="hover:text-white transition-colors"
                  >
                    Parent &amp; Student Reviews
                  </a>
                </li>
                <li>
                  <a
                    href="#book-demo"
                    className="hover:text-white transition-colors"
                  >
                    Book Free Demo Class
                  </a>
                </li>
              </ul>
            </div>

            {/* Programs List */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Classroom Batches
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PROGRAMS_LIST.map((prog) => (
                  <li key={prog.id}>
                    <a
                      href="#programs"
                      className="hover:text-white transition-colors"
                    >
                      {prog.title}{' '}
                      <span className="font-mono text-xs text-slate-500">
                        ({prog.targetGrades})
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026 Victory Classes · Pusta Main Road, Delhi. All rights reserved.</p>
            <p className="font-mono text-slate-500">
              Offline Classroom Coaching · Classes 6–12
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar (< 768px) */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-lg"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-1.5 h-11 px-3 text-xs font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>Call {PHONE_DISPLAY}</span>
          </a>
          <button
            type="button"
            onClick={onBookDemoClick}
            className="inline-flex items-center justify-center gap-1.5 h-11 px-3 text-xs font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book Free Demo</span>
          </button>
        </div>
      </div>
    </>
  );
};
