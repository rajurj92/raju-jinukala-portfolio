import React, { useEffect } from 'react';
import { Copy, Printer, X } from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  FOUNDATIONS,
  PROFILE,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopy: (text: string, message: string) => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose, onCopy }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const plainTextCv = `${PROFILE.name.toUpperCase()}
${PROFILE.roleHeadline}
${PROFILE.location} | ${PROFILE.email} | ${PROFILE.phone} | ${PROFILE.linkedinDisplay}

SUMMARY
${PROFILE.summaryQuote}
${PROFILE.summaryDetails}

EXPERIENCE
${EXPERIENCE_TIMELINE.map(
  (exp) => `${exp.role} — ${exp.company} (${exp.period})\n${exp.bullets.map((b) => `- ${b}`).join('\n')}`
).join('\n\n')}

${FOUNDATIONS.earlyRole.title} — ${FOUNDATIONS.earlyRole.company} (${FOUNDATIONS.earlyRole.period})
${FOUNDATIONS.earlyRole.bullets.map((b) => `- ${b}`).join('\n')}

SKILLS
${SKILL_CATEGORIES.map((c) => `${c.title}: ${c.skills.join(', ')}`).join('\n')}

EDUCATION
${FOUNDATIONS.education.degree} — ${FOUNDATIONS.education.university} (${FOUNDATIONS.education.badge})
Notice Period: ${FOUNDATIONS.education.noticePeriod}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-white dark:bg-[#12131f] border-2 border-black dark:border-[#caf300] brutal-shadow-lime overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#f0ecfa] dark:bg-[#181926] border-b-2 border-black dark:border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-bold text-[#4d5e00] dark:text-[#caf300]">
              Curriculum Vitae · Print-Ready
            </span>
            <h2
              id="cv-modal-title"
              className="font-display font-extrabold text-xl text-[#0f1026] dark:text-white"
            >
              {PROFILE.name} — Resume
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onCopy(plainTextCv, 'Resume copied as plain text!')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#12131f] text-[#0f1026] dark:text-white border-2 border-black dark:border-white/20 font-mono text-xs font-bold hover:bg-[#caf300] hover:text-black transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy Text</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#caf300] text-black border-2 border-black font-mono text-xs font-bold brutal-shadow hover:brightness-95 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-9 h-9 rounded-xl bg-white dark:bg-[#0e0f17] border-2 border-black dark:border-white/20 flex items-center justify-center text-[#0f1026] dark:text-white hover:bg-[#ff4a8d] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#0f1026] dark:text-white/90 font-sans text-sm">
          <div className="border-b-2 border-black/15 dark:border-white/15 pb-4">
            <h3 className="font-display font-extrabold text-2xl text-[#0f1026] dark:text-white">
              {PROFILE.name}
            </h3>
            <p className="font-mono text-xs font-bold text-[#4d5e00] dark:text-[#caf300] mt-1">
              {PROFILE.roleHeadline}
            </p>
            <p className="font-mono text-xs text-[#4a4768] dark:text-white/65 mt-2">
              {PROFILE.location} · {PROFILE.email} · {PROFILE.phone}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#c9185b] dark:text-[#ff4a8d]">
              Professional Summary
            </h4>
            <p className="leading-relaxed">{PROFILE.summaryShort}</p>
          </div>

          <div className="space-y-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#006b75] dark:text-[#00f0ff]">
              Work Experience
            </h4>
            {EXPERIENCE_TIMELINE.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex flex-wrap justify-between gap-2 font-bold">
                  <span>
                    {exp.role} — {exp.company}
                  </span>
                  <span className="font-mono text-xs text-[#4a4768] dark:text-white/65">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-[#272842] dark:text-white/80">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="space-y-1">
              <div className="flex flex-wrap justify-between gap-2 font-bold">
                <span>
                  {FOUNDATIONS.earlyRole.title} — {FOUNDATIONS.earlyRole.company}
                </span>
                <span className="font-mono text-xs text-[#4a4768] dark:text-white/65">
                  {FOUNDATIONS.earlyRole.period}
                </span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-[#272842] dark:text-white/80">
                {FOUNDATIONS.earlyRole.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-black/15 dark:border-white/15">
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#4d5e00] dark:text-[#caf300] mb-1.5">
                Core Technical Stack
              </h4>
              <p className="text-xs leading-relaxed">
                {SKILL_CATEGORIES.flatMap((c) => c.skills).join(' · ')}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#4d5e00] dark:text-[#caf300] mb-1.5">
                Education &amp; Availability
              </h4>
              <p className="text-xs font-semibold">
                {FOUNDATIONS.education.degree} — {FOUNDATIONS.education.university}
              </p>
              <p className="text-xs text-[#4a4768] dark:text-white/65 mt-1">
                Notice Period: {FOUNDATIONS.education.noticePeriod}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
