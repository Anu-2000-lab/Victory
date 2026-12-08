import React, {useEffect, useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {PHONE_DISPLAY, PHONE_HREF} from '../data/victoryData';
import {VictoryLogo} from './VictoryLogo';

interface NavbarProps {
  onBookDemoClick: () => void;
}

const NAV_LINKS = [
  {label: 'Programs', href: '#programs'},
  {label: 'Teaching System', href: '#methodology'},
  {label: 'Batch Schedule', href: '#schedule'},
  {label: 'Reviews', href: '#reviews'},
  {label: 'Visit Pusta Main Road', href: '#visit'},
];

export const Navbar: React.FC<NavbarProps> = ({onBookDemoClick}) => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleLinkClick = () => {
    setDrawerOpen(false);
  };

  return (
    <>
      {/* Top Announcement Bar (scrolls naturally so mobile sticky stays compact) */}
      <div className="bg-[#0F172A] text-slate-200 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
          <p className="font-medium tracking-wide text-slate-200">
            2026–27 Academic Session Admissions Open{' '}
            <span className="text-slate-500 mx-1.5" aria-hidden="true">
              |
            </span>{' '}
            Pusta Main Road, Delhi{' '}
            <span className="hidden sm:inline text-slate-500 mx-1.5" aria-hidden="true">
              |
            </span>{' '}
            <span className="hidden sm:inline text-[#FBBF24] font-medium">
              Free Diagnostic &amp; Demo Classes
            </span>
          </p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>

      {/* Sticky Glassmorphism Navigation (Strict 3-Zone Top Bar Contract) */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-slate-200/90 shadow-sm'
            : 'bg-[#F8FAFC]/95 backdrop-blur-sm border-slate-200/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark + Custom Emblem */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#059669] rounded-md"
          >
            <VictoryLogo className="w-9 h-9 shrink-0" variant="dark" />
            <span className="font-editorial text-xl font-bold tracking-tight text-[#0F172A]">
              Victory Classes
            </span>
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#059669] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#059669] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookDemoClick}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
            >
              Book Free Demo
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
            >
              {drawerOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {drawerOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col space-y-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-3 py-3 text-base font-medium text-slate-800 hover:text-[#059669] hover:bg-slate-50 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onBookDemoClick();
                }}
                className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer"
              >
                Book Free Demo
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
