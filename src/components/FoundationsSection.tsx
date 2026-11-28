import React from 'react';
import { GraduationCap } from 'lucide-react';
import { FOUNDATIONS } from '../data/portfolioData';

export const FoundationsSection: React.FC = () => {
  return (
    <section
      id="career-journey"
      className="w-full bg-[#f1edfa] dark:bg-[#0d0e17] py-16 border-t-2 border-black dark:border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-2.5 py-1 rounded bg-[#0f1026] text-white dark:bg-white dark:text-black font-mono text-xs font-black uppercase tracking-wider border border-black brutal-shadow">
            05 · Foundations
          </span>
          <h2 className="font-display font-extrabold text-3xl text-[#0f1026] dark:text-white tracking-tight">
            Career Foundations &amp; Academics
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Operations Role */}
          <div className="md:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141524] border-2 border-black dark:border-white/20 brutal-shadow flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display font-extrabold text-2xl text-[#0f1026] dark:text-white">
                {FOUNDATIONS.earlyRole.title}
              </h3>
              <span className="font-mono text-xs font-bold text-[#4d5e00] dark:text-[#caf300]">
                {FOUNDATIONS.earlyRole.period}
              </span>
            </div>

            <p className="font-display text-base font-bold text-[#006b75] dark:text-[#00f0ff]">
              {FOUNDATIONS.earlyRole.company}
            </p>

            <ul className="space-y-2 text-[#272842] dark:text-white/85 font-sans text-sm pt-2 list-none">
              {FOUNDATIONS.earlyRole.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0f1026] dark:bg-white/60 shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Education & Availability */}
          <div className="md:col-span-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12131f] border-2 border-black dark:border-white/15 brutal-shadow flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#4d5e00] dark:text-[#caf300]" aria-hidden="true" />
                <span className="font-mono text-xs font-bold uppercase text-[#4d5e00] dark:text-[#caf300]">
                  {FOUNDATIONS.education.badge}
                </span>
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#0f1026] dark:text-white">
                {FOUNDATIONS.education.degree}
              </h3>
              <p className="font-display text-base font-semibold text-[#006b75] dark:text-[#00f0ff]">
                {FOUNDATIONS.education.university}
              </p>
              <p className="font-sans text-xs text-[#4a4768] dark:text-white/75 mt-1 leading-relaxed">
                {FOUNDATIONS.education.description}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#faf7ff] dark:bg-black border-2 border-black dark:border-[#caf300] flex items-center justify-between gap-2 font-mono text-xs">
              <span className="text-[#4a4768] dark:text-white/70">Notice Period:</span>
              <span className="text-[#4d5e00] dark:text-[#caf300] font-bold uppercase">
                {FOUNDATIONS.education.noticePeriod}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
