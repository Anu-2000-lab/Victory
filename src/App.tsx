/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useRef, useState} from 'react';
import {FooterAndMobileBar} from './components/FooterAndMobileBar';
import {HeroSection} from './components/HeroSection';
import {
  DemoPreFill,
  LocationAndDemoSection,
} from './components/LocationAndDemoSection';
import {Navbar} from './components/Navbar';
import {ProgramsSection} from './components/ProgramsSection';
import {ScheduleSection} from './components/ScheduleSection';
import {StatsBar} from './components/StatsBar';
import {TeachingSystemSection} from './components/TeachingSystemSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {
  BatchSlot,
  ProgramItem,
  StudyTrackOption,
} from './data/victoryData';

export default function App() {
  const [demoPreFill, setDemoPreFill] = useState<DemoPreFill | null>(null);
  const studentInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToDemoForm = () => {
    const target = document.getElementById('book-demo');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      window.setTimeout(() => {
        studentInputRef.current?.focus({preventScroll: true});
      }, 450);
    }
  };

  const handleSelectTrackForDemo = (track: StudyTrackOption) => {
    setDemoPreFill({
      program: track.programValue,
      timing: track.timings.includes('Weekend')
        ? 'Weekend'
        : track.timings.includes('3:30')
        ? 'Afternoon'
        : 'Evening',
      requestId: Date.now(),
    });
    scrollToDemoForm();
  };

  const handleEnquireProgram = (program: ProgramItem) => {
    setDemoPreFill({
      program: program.formOption,
      timing: program.recommendedTiming.includes('Weekend')
        ? 'Weekend'
        : program.recommendedTiming.includes('Afternoon')
        ? 'Afternoon'
        : program.recommendedTiming.includes('Morning')
        ? 'Morning'
        : 'Evening',
      requestId: Date.now(),
    });
    scrollToDemoForm();
  };

  const handleSelectScheduleSlot = (slot: BatchSlot) => {
    let matchedProgram = 'Diagnostic Assessment + Academic Counselling';
    if (slot.grades.includes('6 – 8')) {
      matchedProgram = 'Foundation Excellence Batch (Class 6–8)';
    } else if (slot.grades.includes('9') || slot.grades.includes('10')) {
      matchedProgram = 'Secondary Board Mastery (Class 9–10)';
    } else if (slot.grades.includes('11') || slot.grades.includes('12')) {
      matchedProgram = 'Senior Secondary Subject Batches (Class 11–12)';
    }
    if (slot.session === 'weekend') {
      matchedProgram = 'Weekend Doubt & Revision Clinic';
    }

    setDemoPreFill({
      program: matchedProgram,
      timing:
        slot.session === 'morning'
          ? 'Morning'
          : slot.session === 'weekend'
          ? 'Weekend'
          : slot.timeWindow.includes('3:30')
          ? 'Afternoon'
          : 'Evening',
      requestId: Date.now(),
    });
    scrollToDemoForm();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onBookDemoClick={scrollToDemoForm} />

      <main className="flex-1">
        <HeroSection onSelectTrackForDemo={handleSelectTrackForDemo} />
        <StatsBar />
        <ProgramsSection onEnquireProgram={handleEnquireProgram} />
        <ScheduleSection onSelectScheduleSlot={handleSelectScheduleSlot} />
        <TeachingSystemSection />
        <TestimonialsSection />
        <LocationAndDemoSection
          preFill={demoPreFill}
          studentInputRef={studentInputRef}
        />
      </main>

      <FooterAndMobileBar onBookDemoClick={scrollToDemoForm} />
    </div>
  );
}
