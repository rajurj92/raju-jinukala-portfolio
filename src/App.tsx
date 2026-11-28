import { useCallback, useEffect, useRef, useState } from 'react';
import { ContactHub } from './components/ContactHub';
import { CvModal } from './components/CvModal';
import { ExecutiveProfile } from './components/ExecutiveProfile';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { FoundationsSection } from './components/FoundationsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar, ThemeMode } from './components/Navbar';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Toast } from './components/Toast';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview-top');
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = [
      'overview',
      'technical-skills',
      'experience',
      'projects',
      'career-journey',
      'contact',
    ];

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 320) {
        setActiveSection('overview-top');
        return;
      }

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            setActiveSection(sectionIds[i]);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      showToast(
        next === 'light'
          ? 'Switched to Y2K Light Mode!'
          : 'Switched to Cyber Dark Mode!'
      );
      return next;
    });
  }, [showToast]);

  const handleCopy = useCallback(
    (text: string, message: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(message))
          .catch(() => showToast(message));
      } else {
        showToast(message);
      }
    },
    [showToast]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7ff] text-[#0f1026] dark:bg-[#0a0a0f] dark:text-[#e3e1ec]">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenCv={() => setCvOpen(true)}
        activeSection={activeSection}
      />

      <main className="w-full pt-18 sm:pt-20 bg-grid-theme flex-1">
        <div className="flex flex-col w-full">
          <HeroSection onCopy={handleCopy} />
          <ExecutiveProfile />
          <SkillsMatrix />
          <ExperienceTimeline />
          <ProjectsShowcase onCopy={handleCopy} />
          <FoundationsSection />
          <ContactHub onCopy={handleCopy} onNotify={showToast} />
        </div>
      </main>

      <footer className="w-full bg-[#eae5f7] dark:bg-[#07070b] border-t-2 border-black dark:border-white/15 py-10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1 text-center md:text-left">
            <span className="font-display font-extrabold text-lg text-[#0f1026] dark:text-white uppercase">
              {PROFILE.name}
            </span>
            <span className="font-mono text-xs text-[#4a4768] dark:text-white/55">
              {PROFILE.location} · {PROFILE.email}
            </span>
          </div>
          <div className="font-mono text-xs text-[#4a4768] dark:text-white/55">
            © 2025 {PROFILE.name}. All rights reserved.
          </div>
        </div>
      </footer>

      <CvModal
        isOpen={cvOpen}
        onClose={() => setCvOpen(false)}
        onCopy={handleCopy}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
