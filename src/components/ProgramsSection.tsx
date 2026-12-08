import React, {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, BookOpen, Check, MapPin} from 'lucide-react';
import {
  PROGRAM_TABS,
  PROGRAMS_LIST,
  ProgramCategory,
  ProgramItem,
} from '../data/victoryData';
import {useScrollReveal} from '../hooks/useScrollReveal';

interface ProgramsSectionProps {
  onEnquireProgram: (program: ProgramItem) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  onEnquireProgram,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>('all');
  const {ref: sectionRef, isVisible} = useScrollReveal<HTMLDivElement>(0.08);

  const filteredPrograms =
    activeCategory === 'all'
      ? PROGRAMS_LIST
      : PROGRAMS_LIST.filter((item) => item.category === activeCategory);

  return (
    <section id="programs" className="bg-[#F8FAFC] py-16 sm:py-20">
      <div
        ref={sectionRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
            Academic Programs · 2026–27 Session
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
            Structured Batches Built Around School &amp; Board Excellence
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Every classroom program at our Pusta Main Road centre pairs
            concept-first instruction with disciplined weekly testing and
            personal copy checking.
          </p>
        </div>

        {/* Interactive Class & Stream Filter Tabs with Animated Underline */}
        <div className="mt-8 border-b border-slate-200 overflow-x-auto">
          <div
            role="tablist"
            aria-label="Filter academic programs by grade level"
            className="flex items-center gap-6 min-w-max"
          >
            {PROGRAM_TABS.map((tab) => {
              const isActive = tab.id === activeCategory;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative pb-3.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
                    isActive
                      ? 'text-[#0F172A]'
                      : 'text-slate-500 hover:text-[#0F172A]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="programs-tab-underline"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#059669] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((program, idx) => (
            <article
              key={program.id}
              style={{
                transitionDelay: isVisible ? `${Math.min(idx * 65, 260)}ms` : '0ms',
              }}
              className={`reveal-item ${
                isVisible ? 'is-visible' : ''
              } bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between transition-colors duration-200 hover:border-slate-300`}
            >
              <div>
                {/* Clean Unboxed Metadata */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                  <span className="font-mono font-semibold text-[#0F172A]">
                    {program.batchCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#D97706]">
                    {program.targetGrades}
                  </span>
                </div>

                <h3 className="mt-3 font-editorial text-xl font-bold text-[#0F172A] leading-snug">
                  {program.title}
                </h3>

                <div className="mt-2 flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-700">
                  <BookOpen
                    className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{program.subjects}</span>
                </div>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {program.summary}
                </p>

                {/* Learning Outcomes */}
                <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  {program.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <Check
                        className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="flex flex-col gap-1 text-xs text-slate-600 mb-4">
                  <div className="flex items-center gap-1.5">
                    <MapPin
                      className="w-3.5 h-3.5 text-slate-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{program.mode}</span>
                  </div>
                  <p className="font-mono text-[11px] text-slate-500">
                    Evaluation: {program.testCadence}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onEnquireProgram(program)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#059669] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                >
                  <span>Enquire Batch &amp; Fees</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
