import React from 'react';
import {Quote} from 'lucide-react';
import {TESTIMONIALS} from '../data/victoryData';
import {useScrollReveal} from '../hooks/useScrollReveal';

export const TestimonialsSection: React.FC = () => {
  const {ref: sectionRef, isVisible} = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section
      id="reviews"
      className="bg-white border-t border-slate-200 py-16 sm:py-20"
    >
      <div
        ref={sectionRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D97706]">
            Parent &amp; Student Feedback
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
            Trusted by Families Across Pusta Main Road, Delhi
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Steady attendance, disciplined weekly tests, and approachable
            faculty translate directly into measurable school and board exam
            improvements.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              style={{
                transitionDelay: isVisible ? `${Math.min(idx * 70, 220)}ms` : '0ms',
              }}
              className={`reveal-item ${
                isVisible ? 'is-visible' : ''
              } bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-xs font-semibold text-[#059669]">
                    {item.outcome}
                  </p>
                  <Quote
                    className="w-5 h-5 text-slate-300 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-slate-200/90">
                <p className="text-sm font-bold text-[#0F172A]">{item.name}</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {item.role}{' '}
                  <span className="text-slate-400 mx-1" aria-hidden="true">
                    ·
                  </span>{' '}
                  {item.context}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
