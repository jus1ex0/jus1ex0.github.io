import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { CONTACTS, CONTENT, type Lang } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroWorkbench } from './components/HeroWorkbench';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TrajectorySection } from './components/TrajectorySection';
import { PrinciplesAndContact } from './components/PrinciplesAndContact';

const SECTION_IDS = ['hero', 'skills', 'projects', 'trajectory', 'principles', 'contact'];

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('nt-lang');
      return saved === 'en' ? 'en' : 'ru';
    } catch {
      return 'ru';
    }
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('nt-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activeSection, setActiveSection] = useState<string>('hero');

  const content = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.metaTitle;
    try {
      localStorage.setItem('nt-lang', lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang, content.metaTitle]);

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('nt-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="blueprint-shell">
      <Navbar
        lang={lang}
        onLangChange={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
        nav={content.nav}
      />

      <main>
        {/* HERO SECTION */}
        <section
          id="hero"
          className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 flex items-center overflow-hidden"
        >
          {/* Blueprint grid overlay + slow drifting ambient cold-blue orbs */}
          <div className="blueprint-grid absolute inset-0 pointer-events-none" />
          <div
            className="ambient-orb-a pointer-events-none absolute -top-24 right-[6%] w-[420px] h-[420px] rounded-full blur-[110px]"
            style={{ background: 'var(--glow-primary)' }}
          />
          <div
            className="ambient-orb-b pointer-events-none absolute bottom-0 left-[-6%] w-[360px] h-[360px] rounded-full blur-[100px]"
            style={{ background: 'var(--glow-secondary)' }}
          />

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Editorial Identity */}
              <div className="lg:col-span-6 space-y-7">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-wrap items-center gap-3"
                >
                  {content.hero.badge && (
                    <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--ink-2)]">
                      <span className="status-dot" />
                      <span>{content.hero.badge}</span>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase text-[var(--muted)]">
                    <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{content.hero.coordinates}</span>
                  </span>
                </motion.div>

                <h1 className="display-hero text-[var(--ink)] m-0">
                  {content.hero.headlineLines.map((line, idx) => (
                    <span key={idx} className="block overflow-hidden pb-1 -mb-1">
                      <motion.span
                        initial={{ y: '105%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.55,
                          delay: 0.08 + idx * 0.09,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`block ${idx === 2 ? 'text-[var(--accent)]' : ''}`}
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.32 }}
                  className="text-[15px] sm:text-[17px] leading-[1.72] text-[var(--ink-2)] max-w-xl m-0"
                >
                  {content.hero.lead}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.4 }}
                  className="flex flex-wrap items-center gap-3 pt-1"
                >
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href={CONTACTS.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 chamfer-btn text-sm font-medium bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90 transition-opacity"
                  >
                    <span>{content.hero.primaryCta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                  >
                    <span>{content.hero.secondaryCta}</span>
                    <ArrowDownRight className="w-4 h-4 text-[var(--accent)]" />
                  </motion.a>
                </motion.div>

                {/* Hairline-separated engineering specs strip */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.48 }}
                  className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--border)]"
                >
                  {content.hero.metrics.map((metric) => (
                    <div key={metric.label} className="space-y-1">
                      <div className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)]">
                        {metric.value}
                      </div>
                      <div className="text-[11px] sm:text-xs leading-snug text-[var(--muted)]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Right Column: Interactive Engineering Workbench */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6"
              >
                <HeroWorkbench
                  layers={content.workbench}
                  title={content.hero.workbenchTitle}
                  subtitle={content.hero.workbenchSubtitle}
                  pipelineCaption={content.hero.pipelineCaption}
                  inspectToggleOn={content.hero.inspectToggleOn}
                  inspectToggleOff={content.hero.inspectToggleOff}
                />
              </motion.div>
            </div>
          </div>
        </section>

        <SkillsSection data={content.skillsSection} />
        <ProjectsSection
          data={content.projectsSection}
          domainLabels={content.skillsSection.domainLabels}
        />
        <TrajectorySection data={content.trajectorySection} />
        <PrinciplesAndContact
          principles={content.principlesSection}
          contact={content.contactSection}
          footer={content.footer}
          nav={content.nav}
        />
      </main>
    </div>
  );
}
