import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, Globe, Monitor } from 'lucide-react';
import type { DomainId, SiteContent } from '../data/content';

interface SkillsSectionProps {
  data: SiteContent['skillsSection'];
}

const DOMAIN_ICONS: Record<Exclude<DomainId, 'all'>, typeof Bot> = {
  bots: Bot,
  lowlevel: Cpu,
  web: Globe,
  desktop: Monitor,
};

function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function SkillsSection({ data }: SkillsSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState<DomainId>('all');

  const filters: { id: DomainId; label: string }[] = [
    { id: 'all', label: data.filterAll },
    { id: 'bots', label: data.domainLabels.bots },
    { id: 'web', label: data.domainLabels.web },
    { id: 'desktop', label: data.domainLabels.desktop },
    { id: 'lowlevel', label: data.domainLabels.lowlevel },
  ];

  return (
    <section
      id="skills"
      className="relative py-14 sm:py-16 scroll-mt-16 border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading + sharp segmented filter ledger */}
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
            {filters.map((filter) => {
              const active = selectedDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedDomain(filter.id)}
                  className={`relative px-3.5 py-2 text-xs font-mono tracking-wide transition-colors border ${
                    active
                      ? 'text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                      : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      className="absolute inset-0 bg-[var(--accent)] -z-0"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-column sharp CAD bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {data.groups.map((group, idx) => {
            const Icon = DOMAIN_ICONS[group.domain];
            const isDimmed = selectedDomain !== 'all' && selectedDomain !== group.domain;
            const colSpan =
              idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <motion.article
                key={group.id}
                onMouseMove={handleSpotlight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`${colSpan} arch-panel arch-panel-interactive cad-corners spotlight-card p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                  isDimmed ? 'opacity-40 scale-[0.99]' : 'opacity-100'
                }`}
                style={{
                  borderColor:
                    selectedDomain === group.domain ? 'var(--accent)' : undefined,
                }}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="inline-flex items-center justify-center w-10 h-10 arch-inset text-[var(--accent)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--muted)]">
                      LAYER // {group.index}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                    {group.subtitle}
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium arch-inset border-l-2 border-l-[var(--border-strong)] text-[var(--ink)] hover:border-l-[var(--accent)] hover:border-[var(--border-strong)] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <span>{item.name}</span>
                      {item.note && (
                        <span className="font-mono text-[10px] text-[var(--muted)]">
                          · {item.note}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
