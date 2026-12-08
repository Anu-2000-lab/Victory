import React, {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  CAMPUS_ADDRESS,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROGRAMS_LIST,
} from '../data/victoryData';

export interface DemoPreFill {
  program: string;
  timing: string;
  requestId: number;
}

interface LocationAndDemoSectionProps {
  preFill: DemoPreFill | null;
  studentInputRef: React.RefObject<HTMLInputElement | null>;
}

const TIMING_OPTIONS = [
  'Morning Batch (6:45 AM – 8:30 AM)',
  'Afternoon Batch (3:30 PM – 5:00 PM)',
  'Evening Batch (4:15 PM – 7:30 PM)',
  'Weekend (Sat & Sun Clinics / Test Series)',
];

const PROGRAM_OPTIONS = [
  ...PROGRAMS_LIST.map((p) => p.formOption),
  'Diagnostic Assessment + Academic Counselling',
];

interface FormErrors {
  studentName?: string;
  phone?: string;
  program?: string;
}

export const LocationAndDemoSection: React.FC<LocationAndDemoSectionProps> = ({
  preFill,
  studentInputRef,
}) => {
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProgram, setSelectedProgram] = useState(PROGRAM_OPTIONS[1]);
  const [preferredTiming, setPreferredTiming] = useState(TIMING_OPTIONS[2]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    studentName: string;
    phone: string;
    program: string;
    timing: string;
  } | null>(null);

  useEffect(() => {
    if (!preFill) return;
    setSubmittedData(null);
    if (preFill.program) {
      setSelectedProgram(preFill.program);
    }
    if (preFill.timing) {
      const matched = TIMING_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(preFill.timing.toLowerCase())
      );
      if (matched) setPreferredTiming(matched);
    }
  }, [preFill]);

  const validatePhone = (raw: string): boolean => {
    const digits = raw.replace(/\D/g, '');
    // Accept 10-digit Indian mobile, 11-digit with leading 0 (like 07678680154), or 12-digit with 91
    if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
    if (digits.length === 11 && digits.startsWith('0'))
      return /^[6-9]\d{9}$/.test(digits.slice(1));
    if (digits.length === 12 && digits.startsWith('91'))
      return /^[6-9]\d{9}$/.test(digits.slice(2));
    return false;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    const cleanName = studentName.trim();
    if (cleanName.length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }

    if (!validatePhone(phone)) {
      nextErrors.phone =
        'Enter a valid 10-digit Indian mobile number (e.g. 9876543210).';
    }

    if (!selectedProgram) {
      nextErrors.program = 'Please choose a class or coaching program.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedData({
      studentName: cleanName,
      phone: phone.trim(),
      program: selectedProgram,
      timing: preferredTiming,
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setStudentName('');
    setPhone('');
    setErrors({});
  };

  return (
    <section
      id="visit"
      className="bg-[#F8FAFC] border-t border-slate-200 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Campus Location & Connectivity Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0F172A] text-[#F8FAFC] rounded-xl border border-slate-800 p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FBBF24]">
                Visit Our Classroom Campus
              </p>
              <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-white text-balance">
                Victory Classes · Pusta Main Road, Delhi
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                Parents and students are welcome to visit the centre for an
                in-person academic counselling session, check study booklets, and
                attend two free trial classes.
              </p>

              {/* Key Contact Details */}
              <dl className="mt-6 space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Campus Address
                    </dt>
                    <dd className="text-sm sm:text-base font-medium text-white mt-0.5">
                      {CAMPUS_ADDRESS}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#FBBF24] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Batch &amp; Counselling Hours
                    </dt>
                    <dd className="text-sm sm:text-base font-medium text-white mt-0.5">
                      Mon–Sat: Morning &amp; Evening Batches
                    </dd>
                    <dd className="font-mono text-xs text-slate-400 mt-0.5">
                      6:45 AM – 8:30 AM · 3:30 PM – 7:30 PM
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Admissions Helpline
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={PHONE_HREF}
                        className="font-mono text-lg font-semibold text-emerald-400 hover:text-emerald-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 rounded-sm"
                      >
                        {PHONE_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Clean Local Connectivity Schematic SVG Card */}
            <div className="mt-8 rounded-lg bg-slate-900/90 border border-slate-800 p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                  <Navigation
                    className="w-3.5 h-3.5 text-[#FBBF24]"
                    aria-hidden="true"
                  />
                  <span>Local Corridor Access</span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  Main Road Frontage
                </span>
              </div>

              <svg
                viewBox="0 0 320 96"
                className="w-full h-auto"
                fill="none"
                aria-hidden="true"
              >
                {/* Grid backdrop */}
                <rect
                  x="1"
                  y="1"
                  width="318"
                  height="94"
                  rx="6"
                  fill="#0B1220"
                  stroke="#1E293B"
                />
                {/* Pusta Main Road Corridor */}
                <path
                  d="M16 56 H304"
                  stroke="#334155"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M16 56 H304"
                  stroke="#64748B"
                  strokeWidth="1.2"
                  strokeDasharray="8 6"
                />
                {/* Campus Marker */}
                <circle cx="160" cy="36" r="10" fill="#059669" />
                <path
                  d="M160 46V56"
                  stroke="#10B981"
                  strokeWidth="2"
                />
                <text
                  x="160"
                  y="20"
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Victory Classes (Pusta Main Rd)
                </text>
                <text
                  x="48"
                  y="80"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Bus &amp; Auto Route
                </text>
                <text
                  x="266"
                  y="80"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Well-Lit Walkable Access
                </text>
              </svg>
            </div>
          </div>

          {/* Right Column: Interactive Book a Free Demo Class Form */}
          <div
            id="book-demo"
            className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-center"
          >
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
                Free Diagnostic &amp; 2-Day Trial
              </p>
              <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Book a Free Demo Class
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Reserve a seat in your preferred grade batch. We will call back
                to confirm your classroom timing and share the fee structure.
              </p>
            </div>

            {submittedData ? (
              <motion.div
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="mt-6 rounded-xl border border-[#059669]/30 bg-emerald-50/70 p-6"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#059669] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
                      Demo Request Confirmed for {submittedData.studentName}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                      Our academic coordinator at Pusta Main Road will reach out
                      on{' '}
                      <span className="font-mono font-semibold text-[#0F172A]">
                        {submittedData.phone}
                      </span>{' '}
                      shortly to confirm your classroom demo timing.
                    </p>
                  </div>
                </div>

                <dl className="mt-5 pt-4 border-t border-emerald-200/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div>
                    <dt className="text-slate-500 font-medium">
                      Selected Program
                    </dt>
                    <dd className="font-semibold text-[#0F172A] mt-0.5">
                      {submittedData.program}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 font-medium">
                      Preferred Timing
                    </dt>
                    <dd className="font-semibold text-[#0F172A] mt-0.5">
                      {submittedData.timing}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Need Immediate Info? Call {PHONE_DISPLAY}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Submit Another Request</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Student Name */}
                  <div>
                    <label
                      htmlFor="demo-student-name"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Student Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      ref={studentInputRef}
                      id="demo-student-name"
                      name="studentName"
                      type="text"
                      autoComplete="name"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        if (errors.studentName) {
                          setErrors((prev) => ({...prev, studentName: undefined}));
                        }
                      }}
                      placeholder="e.g. Aarav Sharma"
                      aria-invalid={Boolean(errors.studentName)}
                      aria-describedby={
                        errors.studentName ? 'error-student-name' : undefined
                      }
                      className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                        errors.studentName
                          ? 'border-red-500 focus:ring-red-500/20'
                          : 'border-slate-300 focus:border-[#059669] focus:ring-[#059669]/20'
                      }`}
                    />
                    {errors.studentName && (
                      <p
                        id="error-student-name"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.studentName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Parent / Student Phone <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="demo-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({...prev, phone: undefined}));
                        }
                      }}
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm font-mono text-[#0F172A] placeholder:font-sans placeholder:text-slate-400 bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                        errors.phone
                          ? 'border-red-500 focus:ring-red-500/20'
                          : 'border-slate-300 focus:border-[#059669] focus:ring-[#059669]/20'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Class / Program Dropdown */}
                <div>
                  <label
                    htmlFor="demo-program"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Class &amp; Program <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="demo-program"
                    name="program"
                    value={selectedProgram}
                    onChange={(e) => setSelectedProgram(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:bg-white focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20 transition-colors"
                  >
                    {PROGRAM_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Batch Timing */}
                <div>
                  <label
                    htmlFor="demo-timing"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Preferred Batch Timing
                  </label>
                  <select
                    id="demo-timing"
                    name="timing"
                    value={preferredTiming}
                    onChange={(e) => setPreferredTiming(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:bg-white focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20 transition-colors"
                  >
                    {TIMING_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                  >
                    Confirm Free Demo Class
                  </button>
                  <p className="text-xs text-slate-500">
                    Or call directly at{' '}
                    <a
                      href={PHONE_HREF}
                      className="font-mono font-semibold text-[#0F172A] underline underline-offset-2 hover:text-[#059669]"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
