import React, {useState} from 'react';
import {Calendar, Clock} from 'lucide-react';
import {BATCH_SCHEDULE, BatchSlot} from '../data/victoryData';
import {useScrollReveal} from '../hooks/useScrollReveal';

interface ScheduleSectionProps {
  onSelectScheduleSlot: (slot: BatchSlot) => void;
}

type SessionFilter = 'all' | 'morning' | 'evening' | 'weekend';

const SESSION_FILTERS: {id: SessionFilter; label: string}[] = [
  {id: 'all', label: 'All Timings'},
  {id: 'morning', label: 'Morning Batches'},
  {id: 'evening', label: 'Evening Batches'},
  {id: 'weekend', label: 'Weekend Clinics'},
];

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({
  onSelectScheduleSlot,
}) => {
  const [sessionFilter, setSessionFilter] = useState<SessionFilter>('all');
  const {ref: sectionRef, isVisible} = useScrollReveal<HTMLDivElement>(0.1);

  const visibleSlots =
    sessionFilter === 'all'
      ? BATCH_SCHEDULE
      : BATCH_SCHEDULE.filter((slot) => slot.session === sessionFilter);

  return (
    <section
      id="schedule"
      className="bg-white border-y border-slate-200 py-16 sm:py-20"
    >
      <div
        ref={sectionRef}
        className={`reveal-item ${
          isVisible ? 'is-visible' : ''
        } max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D97706]">
              Batch Schedule · Pusta Main Road Centre
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
              Morning, Evening &amp; Weekend Classroom Timings
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Flexible pre-school and post-school offline batches designed to
              prevent school commute fatigue and keep weekly tests consistent.
            </p>
          </div>

          {/* Segmented Session Filter */}
          <div
            role="tablist"
            aria-label="Filter batch schedule by session time"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start"
          >
            {SESSION_FILTERS.map((filter) => {
              const active = sessionFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSessionFilter(filter.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
                    active
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Table & Mobile Cards */}
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-[#F8FAFC]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-white text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4 sm:px-5">Code</th>
                <th className="py-3.5 px-4 sm:px-5">Program &amp; Grade</th>
                <th className="py-3.5 px-4 sm:px-5">Days &amp; Timing</th>
                <th className="py-3.5 px-4 sm:px-5">Weekly Test</th>
                <th className="py-3.5 px-4 sm:px-5">Availability</th>
                <th className="py-3.5 px-4 sm:px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm bg-white">
              {visibleSlots.map((slot) => (
                <tr
                  key={slot.id}
                  className="hover:bg-[#F8FAFC] transition-colors"
                >
                  <td className="py-4 px-4 sm:px-5 font-mono text-xs font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                    {slot.batchCode}
                  </td>
                  <td className="py-4 px-4 sm:px-5">
                    <p className="font-semibold text-[#0F172A]">
                      {slot.program}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {slot.grades}
                    </p>
                  </td>
                  <td className="py-4 px-4 sm:px-5 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 font-mono text-xs text-[#0F172A] tabular-nums">
                      <Clock
                        className="w-3.5 h-3.5 text-[#059669] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{slot.timeWindow}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{slot.days}</p>
                  </td>
                  <td className="py-4 px-4 sm:px-5 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-700">
                      <Calendar
                        className="w-3.5 h-3.5 text-[#D97706] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{slot.weeklyTestDay}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 sm:px-5 whitespace-nowrap">
                    <span className="text-xs font-semibold text-[#059669]">
                      {slot.seatsStatus}
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onSelectScheduleSlot(slot)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-slate-100 hover:bg-[#059669] hover:text-white rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                    >
                      Book Demo Slot
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
