import React, { useState } from 'react';
import { Download, ExternalLink, Menu, Moon, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export type ThemeMode = 'dark' | 'light';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCv: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'overview-top', href: '#top', label: 'Overview' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'technical-skills', href: '#technical-skills', label: 'Skills' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'career-journey', href: '#career-journey', label: 'Foundations' },
  { id: 'contact', href: '#contact', label: 'Hire Me' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenCv,
  activeSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 dark:bg-[#0a0a0f]/92 backdrop-blur-xl border-b-2 border-black dark:border-white/10 transition-colors">
      <div className="h-18 sm:h-20 max-w-[1360px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#caf300] rounded-lg"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-[#caf300] border-2 border-black flex items-center justify-center font-mono font-black text-black text-lg brutal-shadow transform -rotate-2 group-hover:rotate-0 transition-transform">
              {PROFILE.initials}
            </div>
            <span className="absolute -top-2 -right-3 text-[10px] font-mono font-bold bg-[#ff4a8d] text-white px-1.5 py-0.5 rounded border border-black transform rotate-12 leading-none">
              {PROFILE.versionBadge}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg text-[#0f1026] dark:text-white tracking-tight uppercase whitespace-nowrap">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[11px] text-[#4a4768] dark:text-white/55 whitespace-nowrap">
              React.js · Web Architecture
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 p-1.5 rounded-xl bg-[#f0ecfa] dark:bg-[#141520] border-2 border-black dark:border-white/15"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00f0ff] ${
                  isActive
                    ? 'font-bold bg-[#caf300] text-black border border-black brutal-shadow'
                    : 'font-semibold text-[#2b2848] dark:text-white/75 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'Y2K Light' : 'Cyber Dark'} mode`}
            className="brutal-btn flex items-center gap-2 px-2.5 sm:px-3 py-1.5 min-h-[40px] rounded-xl bg-white dark:bg-[#141522] border-2 border-black brutal-shadow text-[#0f1026] dark:text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4a8d]"
          >
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-lg border border-black font-black ${
                theme === 'dark'
                  ? 'bg-[#caf300] text-black'
                  : 'bg-[#ff4a8d] text-white'
              }`}
            >
              {theme === 'dark' ? (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </span>
            <span className="font-mono text-xs font-extrabold uppercase tracking-tight">
              {theme === 'dark' ? 'CYBER' : 'Y2K'}
            </span>
            <span
              className={`hidden md:inline-flex text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border border-black ${
                theme === 'dark'
                  ? 'bg-[#ff4a8d] text-white'
                  : 'bg-[#caf300] text-black'
              }`}
            >
              {theme === 'dark' ? 'DARK' : 'LIGHT'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="brutal-btn hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-[#caf300] text-black font-display font-bold text-xs uppercase tracking-wider border-2 border-black brutal-shadow cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-[#caf300]"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>CV</span>
          </button>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl bg-[#f5f2fc] dark:bg-[#181922] text-[#0f1026] dark:text-white/85 hover:text-[#006b75] dark:hover:text-[#00f0ff] font-mono text-xs font-semibold border-2 border-black dark:border-white/15 hover:border-[#00f0ff] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00f0ff]"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">LinkedIn</span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#f0ecfa] dark:bg-[#141522] border-2 border-black dark:border-white/20 text-[#0f1026] dark:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t-2 border-black dark:border-white/15 bg-white dark:bg-[#0d0e17] px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold border-2 transition-colors ${
                    isActive
                      ? 'bg-[#caf300] text-black border-black brutal-shadow'
                      : 'bg-[#f5f2fc] dark:bg-[#141522] text-[#0f1026] dark:text-white border-black/15 dark:border-white/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCv();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#caf300] text-black font-display font-bold text-xs uppercase border-2 border-black brutal-shadow cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>View CV</span>
              </button>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff4a8d] text-white font-display font-bold text-xs uppercase border-2 border-black brutal-shadow"
              >
                <ExternalLink className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
