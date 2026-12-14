import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import type { DomainId, ProjectItem, SiteContent } from '../data/content';
import { ProjectSchematic } from './ProjectSchematic';

interface ProjectsSectionProps {
  data: SiteContent['projectsSection'];
  domainLabels: SiteContent['skillsSection']['domainLabels'];
}

function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function ProjectsSection({ data, domainLabels }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<DomainId>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const syncedActiveProject = activeProject
    ? data.projects.find((p) => p.id === activeProject.id) ?? null
    : null;

  const filtered =
    filter === 'all'
      ? data.projects
      : data.projects.filter((project) => project.domain === filter);

  const filterTabs: { id: DomainId; label: string }[] = [
    { id: 'all', label: data.filterAll },
    { id: 'bots', label: domainLabels.bots },
    { id: 'web', label: domainLabels.web },
    { id: 'desktop', label: domainLabels.desktop },
    { id: 'lowlevel', label: domainLabels.lowlevel },
  ];

  return (
    <section
      id="projects"
      className="relative py-14 sm:py-16 scroll-mt-16 border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.42 }}
            className="max-w-2xl"
          >
            <h2 className="section-title text-[var(--ink)]">{data.title}</h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[var(--ink-2)]">
              {data.lead}
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-mono tracking-wide transition-colors border ${
                    isSelected
                      ? 'text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                      : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      className="absolute inset-0 bg-[var(--accent)] -z-0"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                onMouseMove={handleSpotlight}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.36, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActiveProject(project)}
                className="group cursor-pointer arch-panel arch-panel-interactive cad-corners spotlight-card p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                    <span className="text-[var(--accent)] tracking-[0.14em]">
                      {project.index}
                    </span>
                    <div className="flex items-center gap-2 text-[var(--muted)]">
                      <span className="px-2.5 py-0.5 arch-inset text-[var(--ink-2)]">
                        {project.domainLabel}
                      </span>
                      <span>{project.year}</span>
                    </div>
                  </div>

                  <ProjectSchematic type={project.schematic} />

                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)] group-hover:text-[var(--accent-bright)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-2)]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 space-y-4 pt-4 border-t border-[var(--border)]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] font-mono arch-inset text-[var(--ink-2)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-[var(--accent)] pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      {data.openCase}
                    </span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Sharp architectural detail modal */}
      <AnimatePresence>
        {syncedActiveProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative cad-corners w-full max-w-2xl border border-[var(--border-strong)] bg-[var(--surface-solid)] shadow-2xl overflow-hidden my-auto"
            >
              <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-[var(--accent)] tracking-[0.14em]">
                    {syncedActiveProject.index}
                  </span>
                  <span className="text-[var(--muted)]">//</span>
                  <span className="text-[var(--ink-2)]">{syncedActiveProject.domainLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border)] text-xs font-mono text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                >
                  <span>{data.closeCase}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-6 sm:p-7 space-y-6 max-h-[80vh] overflow-y-auto">
                <ProjectSchematic type={syncedActiveProject.schematic} />

                <div>
                  <h3
                    id="case-modal-title"
                    className="text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)]"
                  >
                    {syncedActiveProject.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-2)] leading-relaxed">
                    {syncedActiveProject.tagline}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 arch-inset">
                    <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent)] mb-2">
                      {data.modalChallenge}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink-2)] m-0">
                      {syncedActiveProject.challenge}
                    </p>
                  </div>
                  <div className="p-4 arch-inset">
                    <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent)] mb-2">
                      {data.modalSolution}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink-2)] m-0">
                      {syncedActiveProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent)] mb-3">
                    {data.modalOutcome}
                  </div>
                  <ul className="space-y-2.5 m-0 p-0 list-none">
                    {syncedActiveProject.outcome.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--border)]">
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] mb-3">
                    {data.modalStack}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {syncedActiveProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono arch-inset text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
