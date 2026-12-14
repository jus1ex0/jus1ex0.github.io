import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import type { SiteContent } from '../data/content';

interface TrajectorySectionProps {
  data: SiteContent['trajectorySection'];
}

export function TrajectorySection({ data }: TrajectorySectionProps) {
  return (
    <section
      id="trajectory"
      className="relative py-14 sm:py-16 scroll-mt-16 border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <h2 className="section-title text-[var(--ink)]">{data.title}</h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[var(--ink-2)]">
            {data.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: BMSTU Academic Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
              e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
            }}
            className="lg:col-span-5 arch-panel cad-corners spotlight-card p-6 sm:p-8 relative"
          >
            <div className="relative z-10 flex items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center justify-center w-11 h-11 arch-inset text-[var(--accent)]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 arch-inset text-[var(--accent)]">
                {data.eduEyebrow}
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.035em] text-[var(--ink)]">
                {data.eduTitle}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[var(--accent)]">
                {data.eduDepartment}
              </p>
              <p className="mt-1 text-xs font-mono text-[var(--muted)]">
                {data.eduUniversity}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[var(--ink-2)]">
                {data.eduNote}
              </p>

              <div className="mt-6 pt-6 border-t border-[var(--border)]">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] mb-3.5">
                  <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{data.eduCoursesTitle}</span>
                </div>
                <ul className="space-y-2.5 m-0 p-0 list-none">
                  {data.eduCourses.map((course, i) => (
                    <li
                      key={course}
                      className="flex items-center gap-3 text-sm text-[var(--ink)]"
                    >
                      <span className="font-mono text-[10px] text-[var(--accent)] w-5">
                        0{i + 1}
                      </span>
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right: Clean editorial horizontal-ruled timeline */}
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--muted)] mb-5">
              {data.timelineEyebrow}
            </div>

            <div className="border-t border-[var(--border)]">
              {data.milestones.map((item, idx) => (
                <motion.div
                  key={item.period}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="py-7 border-b border-[var(--border)] grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 group"
                >
                  <div className="sm:col-span-3">
                    <span className="inline-block font-mono text-xs font-medium tracking-wider text-[var(--accent)] px-2.5 py-1 arch-inset border-l-2 border-l-[var(--accent)]">
                      {item.period}
                    </span>
                  </div>

                  <div className="sm:col-span-9 space-y-2.5">
                    <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
                      {item.role}
                    </h3>
                    <div className="font-mono text-[11px] tracking-wide text-[var(--muted)]">
                      {item.focus}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink-2)] m-0">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-[11px] font-mono arch-inset text-[var(--ink-2)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
