import React, { useEffect, useState } from 'react';
import { Check, Code2, Copy, ExternalLink, Eye, Maximize2, X } from 'lucide-react';
import { FEATURED_PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectsShowcaseProps {
  onCopy: (text: string, message: string) => void;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({ onCopy }) => {
  const [activeTabs, setActiveTabs] = useState<Record<string, 'preview' | 'code'>>({
    'ksm-portal': 'preview',
    'responsive-framework': 'preview',
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyCode = (project: ProjectItem) => {
    onCopy(project.codeSnippet, `${project.codeFileName} copied!`);
    setCopiedId(project.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section id="projects" className="w-full py-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-[#ff4a8d] text-white font-mono text-xs font-black uppercase tracking-wider border border-black brutal-shadow">
              04 · Portfolio
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f1026] dark:text-white tracking-tight">
              Featured Client Projects &amp; Architecture
            </h2>
          </div>

          <p className="font-sans text-sm text-[#4a4768] dark:text-white/65 max-w-sm">
            Real-world client work showcasing UI component modularity, design precision, and responsive delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FEATURED_PROJECTS.map((project) => {
            const currentTab = activeTabs[project.id] || 'preview';
            const kickerColor =
              project.accent === 'lime'
                ? 'text-[#4d5e00] dark:text-[#caf300]'
                : 'text-[#006b75] dark:text-[#00f0ff]';
            const subtitleColor =
              project.accent === 'lime' ? 'text-[#caf300]' : 'text-[#00f0ff]';
            const hasImageError = imageErrors[project.id];

            return (
              <article
                key={project.id}
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#12131f] border-2 border-black dark:border-white/20 brutal-shadow flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  {/* Top Bar of Card */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className={`font-mono text-xs font-bold ${kickerColor}`}>
                      {project.kicker}
                    </span>

                    <div className="flex items-center gap-2">
                      <div className="inline-flex p-1 rounded-lg bg-[#f0ecfa] dark:bg-black border border-black dark:border-white/20 font-mono text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveTabs((prev) => ({ ...prev, [project.id]: 'preview' }))
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            currentTab === 'preview'
                              ? 'bg-[#caf300] text-black border border-black/20'
                              : 'text-[#4a4768] dark:text-white/70 hover:text-black dark:hover:text-white'
                          }`}
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Preview</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveTabs((prev) => ({ ...prev, [project.id]: 'code' }))
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            currentTab === 'code'
                              ? 'bg-[#caf300] text-black border border-black/20'
                              : 'text-[#4a4768] dark:text-white/70 hover:text-black dark:hover:text-white'
                          }`}
                        >
                          <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Code</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setModalProject(project)}
                        aria-label={`Inspect ${project.title} in full view`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#f0ecfa] dark:bg-[#1a1b28] border border-black dark:border-white/20 text-[#0f1026] dark:text-white hover:bg-[#caf300] hover:text-black transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Viewport Box */}
                  <div className="relative w-full h-[240px] rounded-xl overflow-hidden bg-[#07070d] border-2 border-black dark:border-white/15">
                    {currentTab === 'preview' ? (
                      <div
                        onClick={() => setModalProject(project)}
                        className="relative w-full h-full cursor-pointer group"
                      >
                        {!hasImageError ? (
                          <img
                            src={project.imageUrl}
                            alt={project.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImageErrors((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#141524] via-[#1b1c2e] to-[#0a0a0f] flex items-center justify-center p-6">
                            <span className="font-mono text-xs text-white/60">
                              {project.title}
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 flex flex-col justify-end">
                          <h3 className="font-display font-bold text-lg text-white">
                            {project.title}
                          </h3>
                          <p className={`font-mono text-xs ${subtitleColor}`}>
                            {project.subtitle}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col bg-[#faf8ff] dark:bg-[#07070d]">
                        <div className="px-3 py-2 border-b border-black/15 dark:border-white/10 flex items-center justify-between bg-[#f0ecfa] dark:bg-[#141522]">
                          <span className="font-mono text-[11px] font-bold text-[#0f1026] dark:text-white/80">
                            {project.codeFileName}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyCode(project)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#1a1b28] border border-black/20 dark:border-white/20 font-mono text-[11px] font-semibold text-[#0f1026] dark:text-[#caf300] cursor-pointer"
                          >
                            {copiedId === project.id ? (
                              <>
                                <Check className="w-3 h-3" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-3.5 font-mono text-[11px] text-[#1a1738] dark:text-white/85 overflow-auto flex-1 leading-relaxed">
                          <code>{project.codeSnippet}</code>
                        </pre>
                      </div>
                    )}
                  </div>

                  <p className="font-sans text-sm text-[#272842] dark:text-white/80 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/10 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-[#f5f2fc] dark:bg-black border border-black/20 dark:border-white/15 text-[#0f1026] dark:text-[#caf300] font-mono text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#4d5e00] dark:text-[#caf300] hover:underline"
                      >
                        <span>Live URL</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setModalProject(project)}
                      className="font-mono text-xs font-bold text-[#006b75] dark:text-[#00f0ff] hover:underline cursor-pointer"
                    >
                      Case Details →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Project Lightbox Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalProject(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-white dark:bg-[#12131f] border-2 border-black dark:border-[#caf300] brutal-shadow-lime overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#f0ecfa] dark:bg-[#181926] border-b-2 border-black dark:border-white/15 flex items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold text-[#4d5e00] dark:text-[#caf300]">
                  {modalProject.kicker}
                </span>
                <h3
                  id="modal-project-title"
                  className="font-display font-extrabold text-xl text-[#0f1026] dark:text-white"
                >
                  {modalProject.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {modalProject.liveUrl && (
                  <a
                    href={modalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#caf300] text-black border-2 border-black font-mono text-xs font-bold hover:brightness-95 transition-all"
                  >
                    <span>Live URL</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-xl bg-white dark:bg-[#0e0f17] border-2 border-black dark:border-white/20 flex items-center justify-center text-[#0f1026] dark:text-white hover:bg-[#caf300] hover:text-black cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="rounded-xl overflow-hidden border-2 border-black dark:border-white/15 bg-[#07070d] aspect-video">
                {!imageErrors[modalProject.id] ? (
                  <img
                    src={modalProject.imageUrl}
                    alt={modalProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/60 font-mono text-sm">
                    {modalProject.title}
                  </div>
                )}
              </div>

              <p className="font-sans text-base text-[#272842] dark:text-white/85 leading-relaxed">
                {modalProject.description}
              </p>

              <div className="space-y-2">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#4a4768] dark:text-white/60">
                  Key UI Deliverables
                </h4>
                <ul className="space-y-1.5 font-sans text-sm text-[#0f1026] dark:text-white/90">
                  {modalProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#4d5e00] dark:bg-[#caf300] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border-2 border-black dark:border-white/15 overflow-hidden">
                <div className="px-4 py-2 bg-[#f0ecfa] dark:bg-[#181926] border-b border-black/15 dark:border-white/10 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#0f1026] dark:text-white">
                    {modalProject.codeFileName}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(modalProject)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#caf300] text-black border border-black font-mono text-xs font-bold cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Snippet</span>
                  </button>
                </div>
                <pre className="p-4 bg-[#faf8ff] dark:bg-[#090a10] font-mono text-xs text-[#1a1738] dark:text-white/85 overflow-x-auto leading-relaxed">
                  <code>{modalProject.codeSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
