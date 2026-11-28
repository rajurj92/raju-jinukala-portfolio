import React, { useState } from 'react';
import { Code, Compass, Cpu, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsMatrix: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'html':
        return <Code className="w-5 h-5" aria-hidden="true" />;
      case 'js':
        return <Cpu className="w-5 h-5" aria-hidden="true" />;
      case 'design':
        return <Compass className="w-5 h-5" aria-hidden="true" />;
      default:
        return <Wrench className="w-5 h-5" aria-hidden="true" />;
    }
  };

  return (
    <section id="technical-skills" className="w-full py-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded bg-[#ff4a8d] text-white font-mono text-xs font-black uppercase tracking-wider border border-black brutal-shadow">
                02 · Arsenal
              </span>
              <span className="font-mono text-xs text-[#4a4768] dark:text-white/55">
                Categorized Stack
              </span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f1026] dark:text-white tracking-tight">
              Technical Skills &amp; Proficiency Matrix
            </h2>
          </div>

          <p className="font-sans text-sm text-[#4a4768] dark:text-white/65 max-w-md">
            Calibrated based on direct commercial application, design translation, and component production over 5+ years
            of dedicated web UI engineering.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#f0ecfa] dark:bg-[#141520] border-2 border-black dark:border-white/15 w-fit">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeFilter === 'all'
                ? 'bg-[#caf300] text-black border border-black brutal-shadow'
                : 'text-[#2b2848] dark:text-white/70 hover:text-black dark:hover:text-white'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveFilter(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeFilter === cat.id
                  ? 'bg-[#caf300] text-black border border-black brutal-shadow'
                  : 'text-[#2b2848] dark:text-white/70 hover:text-black dark:hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1
              ? 'md:grid-cols-1 max-w-2xl'
              : 'md:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {visibleCategories.map((cat) => {
            const iconBoxStyles =
              cat.accent === 'lime'
                ? 'bg-[#caf300] text-black'
                : cat.accent === 'pink'
                  ? 'bg-[#ff4a8d] text-white'
                  : cat.accent === 'cyan'
                    ? 'bg-[#00f0ff] text-black'
                    : 'bg-[#0f1026] text-white dark:bg-white dark:text-black';

            const accentText =
              cat.accent === 'lime'
                ? 'text-[#4d5e00] dark:text-[#caf300]'
                : cat.accent === 'pink'
                  ? 'text-[#c9185b] dark:text-[#ff4a8d]'
                  : cat.accent === 'cyan'
                    ? 'text-[#006b75] dark:text-[#00f0ff]'
                    : 'text-[#0f1026] dark:text-white';

            const barFill =
              cat.accent === 'lime'
                ? 'bg-[#caf300]'
                : cat.accent === 'pink'
                  ? 'bg-[#ff4a8d]'
                  : cat.accent === 'cyan'
                    ? 'bg-[#00f0ff]'
                    : 'bg-[#0f1026] dark:bg-white';

            return (
              <div
                key={cat.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#12131d] border-2 border-black dark:border-white/15 brutal-shadow flex flex-col justify-between"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center font-bold ${iconBoxStyles}`}
                    >
                      {renderCategoryIcon(cat.iconName)}
                    </div>
                    <span className={`font-mono text-xs font-bold ${accentText}`}>
                      {cat.level}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#0f1026] dark:text-white">
                    {cat.title}
                  </h3>

                  <p className="font-sans text-xs text-[#4a4768] dark:text-white/65 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#f5f2fc] dark:bg-[#1a1b28] border border-black/20 dark:border-white/10 text-[#0f1026] dark:text-white font-mono text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex flex-col gap-2">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-[#4a4768] dark:text-white/60">Proficiency</span>
                    <span className={`font-black tabular-nums ${accentText}`}>
                      {cat.proficiency}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#e9e4f5] dark:bg-white/10 overflow-hidden border border-black/20 dark:border-white/10">
                    <div
                      className={`h-full ${barFill}`}
                      style={{ width: `${cat.proficiency}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
