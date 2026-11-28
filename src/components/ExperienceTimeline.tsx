import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const [currentRole, secondRole, ...earlierRoles] = EXPERIENCE_TIMELINE;

  return (
    <section
      id="experience"
      className="w-full bg-[#f1edfa] dark:bg-[#0d0e17] py-16 border-t-2 border-black dark:border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-[#00f0ff] text-black font-mono text-xs font-black uppercase tracking-wider border border-black brutal-shadow">
              03 · History
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f1026] dark:text-white tracking-tight">
              Professional Experience Timeline
            </h2>
          </div>

          <div className="font-mono text-xs font-bold text-[#4d5e00] dark:text-[#caf300]">
            {currentRole.period} · Active Role
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Role 1: KSM Technologies */}
          <div className="relative p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141524] border-2 border-black dark:border-[#caf300] brutal-shadow-lime flex flex-col gap-5 overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-display font-extrabold text-2xl text-[#0f1026] dark:text-white">
                    {currentRole.role}
                  </h3>
                  <span className="px-3 py-0.5 rounded-md bg-[#caf300] text-black font-mono text-xs font-black uppercase tracking-wider border border-black">
                    Current Role
                  </span>
                </div>
                <p className="font-display text-lg font-bold text-[#006b75] dark:text-[#00f0ff]">
                  {currentRole.company}
                </p>
              </div>

              <div className="flex flex-col md:items-end font-mono text-xs text-[#4a4768] dark:text-white/75 gap-1">
                <span className="flex items-center gap-1.5 font-bold text-[#4d5e00] dark:text-[#caf300]">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {currentRole.period}
                </span>
                {currentRole.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {currentRole.location}
                  </span>
                )}
              </div>
            </div>

            <ul className="space-y-2 text-[#272842] dark:text-white/90 font-sans text-base pt-1 list-none">
              {currentRole.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#4d5e00] dark:bg-[#caf300] shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {currentRole.tags && (
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-black/10 dark:border-white/10">
                {currentRole.tags.map((tag, idx) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-lg border font-mono text-xs font-bold ${
                      idx === 3
                        ? 'bg-[#00f0ff]/15 text-[#006b75] dark:text-[#00f0ff] border-[#006b75]/40 dark:border-[#00f0ff]/40'
                        : idx < 2
                          ? 'bg-[#caf300]/20 text-[#4d5e00] dark:text-[#caf300] border-[#4d5e00]/40 dark:border-[#caf300]/40'
                          : 'bg-[#f5f2fc] dark:bg-[#202235] text-[#0f1026] dark:text-white border-black/15 dark:border-white/15'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Role 2: Indonex Health Analytics */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12131e] border-2 border-black dark:border-white/15 brutal-shadow flex flex-col gap-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="font-display font-extrabold text-2xl text-[#0f1026] dark:text-white">
                  {secondRole.role}
                </h3>
                <p className="font-display text-lg font-bold text-[#006b75] dark:text-[#00f0ff]">
                  {secondRole.company}
                </p>
              </div>
              <div className="font-mono text-xs text-[#4a4768] dark:text-white/75">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {secondRole.period}
                </span>
              </div>
            </div>

            <ul className="space-y-1.5 text-[#272842] dark:text-white/85 font-sans text-base list-none">
              {secondRole.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#006b75] dark:bg-[#00f0ff] shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Role 3 & 4 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {earlierRoles.map((role, idx) => (
              <div
                key={role.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#12131e] border-2 border-black dark:border-white/15 brutal-shadow flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span
                    className={`font-mono text-xs font-bold ${
                      idx === 0
                        ? 'text-[#c9185b] dark:text-[#ff4a8d]'
                        : 'text-[#4d5e00] dark:text-[#caf300]'
                    }`}
                  >
                    {role.period}
                  </span>
                  <h3 className="font-display font-extrabold text-xl text-[#0f1026] dark:text-white">
                    {role.role}
                  </h3>
                  <p className="font-display text-base font-semibold text-[#006b75] dark:text-[#00f0ff]">
                    {role.company}
                  </p>
                  <p className="text-[#4a4768] dark:text-white/75 font-sans text-sm leading-relaxed">
                    {role.bullets[0]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
