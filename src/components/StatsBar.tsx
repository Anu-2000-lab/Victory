import React, {useEffect, useRef, useState} from 'react';

interface StatConfig {
  id: string;
  targetNumber?: number;
  suffix?: string;
  staticDisplay?: string;
  title: string;
  detail: string;
}

const STATS: StatConfig[] = [
  {
    id: 'batches',
    targetNumber: 18,
    suffix: ' Max',
    title: 'Small Focused Batches',
    detail: 'Capped seats for individual notebook checks',
  },
  {
    id: 'tests',
    targetNumber: 48,
    suffix: '+',
    title: 'Weekly Mock Tests',
    detail: 'Chapter drills & board-pattern evaluation',
  },
  {
    id: 'doubts',
    staticDisplay: '1-on-1',
    title: '1-on-1 Doubt Support',
    detail: 'Remedial hours before unit & board exams',
  },
  {
    id: 'campus',
    staticDisplay: 'Mon–Sat',
    title: 'Pusta Main Road, Delhi',
    detail: 'Morning & evening offline classroom batches',
  },
];

export const StatsBar: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<Record<string, number>>({
    batches: 0,
    tests: 0,
  });

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCounts({batches: 18, tests: 48});
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 900;
          const start = performance.now();

          const step = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setCounts({
              batches: Math.round(18 * eased),
              tests: Math.round(48 * eased),
            });

            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      {threshold: 0.25}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      aria-label="Key Academic Standards"
      className="bg-white border-b border-slate-200"
    >
      <div
        ref={containerRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat, idx) => {
            const valueText =
              stat.targetNumber !== undefined
                ? `${counts[stat.id] ?? stat.targetNumber}${stat.suffix ?? ''}`
                : stat.staticDisplay;

            return (
              <div
                key={stat.id}
                className={`flex flex-col justify-between ${
                  idx > 0 ? 'sm:border-l sm:border-slate-200 sm:pl-6' : ''
                }`}
              >
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0F172A] tabular-nums tracking-tight">
                  {valueText}
                </p>
                <div className="mt-2">
                  <p className="text-sm font-bold text-[#0F172A]">
                    {stat.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    {stat.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
