import React from 'react';
import { Info, Quote } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ExecutiveProfile: React.FC = () => {
  return (
    <section
      id="overview"
      className="w-full bg-[#f1edfa] dark:bg-[#0d0e17] py-14 border-y-2 border-black dark:border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-[#caf300] text-black font-mono text-xs font-black uppercase tracking-wider border border-black brutal-shadow">
              01 · Summary
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0f1026] dark:text-white tracking-tight">
              Executive Profile &amp; Philosophy
            </h2>
          </div>
          <span className="font-mono text-xs font-semibold text-[#006b75] dark:text-[#00f0ff]">
            Scope: Presentation Layer &amp; UI Systems
          </span>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141522] border-2 border-black dark:border-white/15 brutal-shadow flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#caf300] text-black flex items-center justify-center shrink-0 border-2 border-black brutal-shadow">
              <Quote className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="font-display font-semibold text-lg sm:text-xl text-[#0f1026] dark:text-white leading-relaxed">
              &ldquo;UI/Frontend Developer with{' '}
              <strong className="text-[#4d5e00] dark:text-[#caf300] font-black underline decoration-2 underline-offset-4">
                {PROFILE.totalExperience}
              </strong>{' '}
              of overall professional experience across project operations, frontend UI development and graphic design,
              including{' '}
              <strong className="text-[#c9185b] dark:text-[#ff4a8d] font-black underline decoration-2 underline-offset-4">
                {PROFILE.dedicatedUiExperience} in UI-focused roles
              </strong>
              .&rdquo;
            </p>
          </div>

          <div className="pl-0 sm:pl-16 flex flex-col gap-4 text-[#272842] dark:text-white/85 font-sans text-base leading-relaxed">
            <p>
              Strong foundation in{' '}
              <strong className="text-[#0f1026] dark:text-white font-bold bg-[#f0ecfa] dark:bg-white/10 px-1.5 py-0.5 rounded border border-black/10 dark:border-white/10">
                HTML5, CSS3, Bootstrap, and Responsive Web Design
              </strong>
              , with intermediate working knowledge of{' '}
              <strong className="text-[#006b75] dark:text-[#00f0ff] font-bold bg-[#00f0ff]/15 dark:bg-[#00f0ff]/10 px-1.5 py-0.5 rounded">
                JavaScript and React.js
              </strong>
              . Experienced in translating Figma designs into responsive interfaces and developing client-facing UI
              components using React.js and React-Bootstrap.
            </p>

            <div className="p-4 sm:p-5 rounded-xl bg-[#faf7ff] dark:bg-[#1b1c2a] border-2 border-[#ff4a8d]/60 dark:border-[#ff4a8d]/40 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#c9185b] dark:text-[#ff4a8d] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs font-bold text-[#c9185b] dark:text-[#ff4a8d] uppercase tracking-wider">
                  Transparent Technical Scope
                </span>
                <p className="font-sans text-sm text-[#272842] dark:text-white/90">
                  Professional React work has focused primarily on{' '}
                  <span className="text-[#4d5e00] dark:text-[#caf300] font-semibold">
                    component development, reusable UI, and presentation-layer implementation
                  </span>{' '}
                  rather than complex application logic or backend state graphs. Skilled in creating pixel-faithful
                  interfaces that match visual design mockups while maintaining fluid responsiveness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
