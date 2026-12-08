import React from 'react';
import {useScrollReveal} from '../hooks/useScrollReveal';

export const TeachingSystemSection: React.FC = () => {
  const {ref: gridRef, isVisible} = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section
      id="methodology"
      className="bg-[#F8FAFC] bg-light-grid py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
            The Victory Teaching System
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
            Four Classroom Disciplines That Produce Steady Score Growth
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            High board marks rarely come from last-minute cramming. Our
            four-pillar classroom system builds conceptual confidence week after
            week.
          </p>
        </div>

        {/* 4-Pillar Asymmetric Bento Grid */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {/* Pillar 01: Wide Card (7 cols) */}
          <article
            className={`reveal-item ${
              isVisible ? 'is-visible' : ''
            } lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7">
                <p className="font-mono text-xs font-semibold text-[#D97706]">
                  01 · Classroom Foundation
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-bold text-[#0F172A]">
                  01. Concept-First Explanations
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  We build intuition before introducing formulas so students
                  never rely on blind rote memorization. Every topic begins with
                  first-principles reasoning, visual examples, and guided
                  problem solving.
                </p>
                <p className="mt-4 font-mono text-xs text-slate-500">
                  Intuition First → Derivation → Graded Problem Sets
                </p>
              </div>

              {/* Geometric Concept Ladder SVG */}
              <div className="md:col-span-5 flex justify-center">
                <svg
                  viewBox="0 0 220 150"
                  className="w-full max-w-[220px] h-auto"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="10"
                    y="10"
                    width="200"
                    height="130"
                    rx="10"
                    fill="#F8FAFC"
                    stroke="#E2E8F0"
                  />
                  {/* Step 1 */}
                  <rect
                    x="26"
                    y="96"
                    width="52"
                    height="26"
                    rx="4"
                    fill="#0F172A"
                  />
                  <text
                    x="52"
                    y="113"
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    WHY?
                  </text>
                  {/* Step 2 */}
                  <rect
                    x="84"
                    y="62"
                    width="52"
                    height="26"
                    rx="4"
                    fill="#059669"
                  />
                  <text
                    x="110"
                    y="79"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    LOGIC
                  </text>
                  {/* Step 3 */}
                  <rect
                    x="142"
                    y="28"
                    width="52"
                    height="26"
                    rx="4"
                    fill="#D97706"
                  />
                  <text
                    x="168"
                    y="45"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    SOLVE
                  </text>
                  {/* Connecting Path */}
                  <path
                    d="M52 96V75H84M110 62V41H142"
                    stroke="#64748B"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                </svg>
              </div>
            </div>
          </article>

          {/* Pillar 02: Compact Card (5 cols) */}
          <article
            style={{transitionDelay: isVisible ? '80ms' : '0ms'}}
            className={`reveal-item ${
              isVisible ? 'is-visible' : ''
            } lg:col-span-5 bg-[#0F172A] text-[#F8FAFC] rounded-xl border border-slate-800 p-6 sm:p-8 flex flex-col justify-between`}
          >
            <div>
              <p className="font-mono text-xs font-semibold text-[#FBBF24]">
                02 · Individual Attention
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-bold text-white">
                02. Limited Batch Sizes for Individual Tracking
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                With strictly capped classrooms, teachers know every student’s
                strengths, daily attendance, notebook neatness, and chapter-wise
                test progress personally.
              </p>
            </div>

            {/* Small Batch Seat Matrix SVG */}
            <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between gap-4">
              <svg
                viewBox="0 0 180 48"
                className="w-40 h-auto shrink-0"
                fill="none"
                aria-hidden="true"
              >
                {[0, 1, 2, 3, 4, 5].map((col) =>
                  [0, 1, 2].map((row) => (
                    <rect
                      key={`${col}-${row}`}
                      x={col * 28 + 4}
                      y={row * 15 + 3}
                      width="18"
                      height="9"
                      rx="2"
                      fill={
                        col === 5 && row === 2
                          ? '#D97706'
                          : '#059669'
                      }
                      fillOpacity={col === 5 && row === 2 ? '1' : '0.85'}
                    />
                  ))
                )}
              </svg>
              <span className="font-mono text-xs text-slate-300 tabular-nums text-right">
                18 Seats Max
                <br />
                Per Batch
              </span>
            </div>
          </article>

          {/* Pillar 03: Compact Card (5 cols) */}
          <article
            style={{transitionDelay: isVisible ? '150ms' : '0ms'}}
            className={`reveal-item ${
              isVisible ? 'is-visible' : ''
            } lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between`}
          >
            <div>
              <p className="font-mono text-xs font-semibold text-[#059669]">
                03 · Transparent Feedback
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-bold text-[#0F172A]">
                03. Weekly Tests &amp; Parent Progress Updates
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Structured weekly evaluation with clear step-marking feedback on
                calculation accuracy, presentation, and exam time management —
                shared directly with parents.
              </p>
            </div>

            {/* Weekly Score Progression SVG */}
            <div className="mt-6 pt-4 border-t border-slate-100">
              <svg
                viewBox="0 0 260 68"
                className="w-full h-auto"
                fill="none"
                aria-hidden="true"
              >
                <line
                  x1="12"
                  y1="54"
                  x2="248"
                  y2="54"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <path
                  d="M16 48L62 42L108 36L154 27L200 18L242 12"
                  stroke="#059669"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {[
                  {x: 16, y: 48, label: 'W1'},
                  {x: 62, y: 42, label: 'W2'},
                  {x: 108, y: 36, label: 'W3'},
                  {x: 154, y: 27, label: 'W4'},
                  {x: 200, y: 18, label: 'W5'},
                  {x: 242, y: 12, label: 'W6'},
                ].map((pt) => (
                  <g key={pt.label}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="4"
                      fill="#FFFFFF"
                      stroke="#0F172A"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y="65"
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </article>

          {/* Pillar 04: Wide Card (7 cols) */}
          <article
            style={{transitionDelay: isVisible ? '220ms' : '0ms'}}
            className={`reveal-item ${
              isVisible ? 'is-visible' : ''
            } lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7">
                <p className="font-mono text-xs font-semibold text-[#D97706]">
                  04 · Zero Backlog Policy
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-bold text-[#0F172A]">
                  04. Dedicated Doubt-Clearing Hours
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Students never carry unresolved confusion into the next
                  chapter. Extra faculty-supervised doubt hours run before unit
                  tests, mid-terms, and final board examinations.
                </p>
                <p className="mt-4 font-mono text-xs text-slate-500">
                  Post-Class Desk Support + Weekend Remedial Clinics
                </p>
              </div>

              {/* Doubt Clearing Cycle SVG */}
              <div className="md:col-span-5 flex justify-center">
                <svg
                  viewBox="0 0 220 140"
                  className="w-full max-w-[220px] h-auto"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="10"
                    y="10"
                    width="200"
                    height="120"
                    rx="10"
                    fill="#F8FAFC"
                    stroke="#E2E8F0"
                  />
                  <rect
                    x="26"
                    y="26"
                    width="168"
                    height="24"
                    rx="5"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                  />
                  <text
                    x="36"
                    y="41"
                    fill="#0F172A"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    1. Flag Sticky Question
                  </text>

                  <rect
                    x="26"
                    y="58"
                    width="168"
                    height="24"
                    rx="5"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                  />
                  <text
                    x="36"
                    y="73"
                    fill="#059669"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    2. 1-on-1 Board Walkthrough
                  </text>

                  <rect
                    x="26"
                    y="90"
                    width="168"
                    height="24"
                    rx="5"
                    fill="#0F172A"
                  />
                  <text
                    x="36"
                    y="105"
                    fill="#FBBF24"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    3. Re-Solve Similar Set
                  </text>
                </svg>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
