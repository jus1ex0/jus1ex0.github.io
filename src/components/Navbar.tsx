import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { CONTACTS, type Lang, type SiteContent } from '../data/content';
import { JuslexLogo } from './JuslexLogo';

interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: string;
  nav: SiteContent['nav'];
}

export function Navbar({
  lang,
  onLangChange,
  theme,
  onToggleTheme,
  activeSection,
  nav,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'skills', label: nav.skills },
    { id: 'projects', label: nav.projects },
    { id: 'trajectory', label: nav.trajectory },
    { id: 'principles', label: nav.principles },
    { id: 'contact', label: nav.contact },
  ];

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: isScrolled || mobileOpen ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: isScrolled || mobileOpen ? 'blur(14px) saturate(135%)' : 'none',
        WebkitBackdropFilter: isScrolled || mobileOpen ? 'blur(14px) saturate(135%)' : 'none',
      }}
    >
      {/* Ultra-thin scroll progress hairline along top edge */}
      <motion.div
        className="h-[2px] origin-left bg-gradient-to-r from-[var(--accent-deep)] via-[var(--accent)] to-[var(--accent-bright)]"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Custom juslex logo */}
        <a href="#hero" aria-label="juslex — Home">
          <JuslexLogo />
        </a>

        {/* Desktop navigation — sharp architectural rail with sliding underline */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {links.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-2 font-mono text-[12px] tracking-[0.04em] transition-colors ${
                  isActive
                    ? 'text-[var(--accent-bright)]'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    className="absolute bottom-0 inset-x-2.5 h-[2px] bg-[var(--accent)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Sharp RU / EN switch */}
          <div
            className="inline-flex items-center border border-[var(--border)] bg-transparent backdrop-blur-sm font-mono text-[11px]"
            role="group"
            aria-label="Language switcher"
          >
            {(['ru', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLangChange(code)}
                className={`relative px-2.5 py-1.5 uppercase tracking-wider transition-colors ${
                  lang === code
                    ? 'text-[var(--accent-contrast)] font-semibold'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
                aria-pressed={lang === code}
              >
                {lang === code && (
                  <motion.span
                    layoutId="lang-pill"
                    className="absolute inset-0 bg-[var(--accent)] -z-0"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{code}</span>
              </button>
            ))}
          </div>

          {/* Sharp theme toggle */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center w-9 h-9 border border-[var(--border)] bg-transparent backdrop-blur-sm text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors overflow-hidden"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.18 }}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Chamfered header CTA */}
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            href={CONTACTS.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 chamfer-btn-sm text-[13px] font-medium bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90 transition-opacity"
          >
            <span>{nav.cta}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[var(--border)] bg-transparent backdrop-blur-sm text-[var(--ink)]"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--surface-solid)] backdrop-blur-xl px-5 py-4"
          >
            <nav className="flex flex-col gap-1">
              {links.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 font-mono text-sm transition-colors border-l-2 ${
                    activeSection === item.id
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                      : 'border-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={CONTACTS.telegramUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 chamfer-btn-sm text-sm font-medium bg-[var(--accent)] text-[var(--accent-contrast)]"
              >
                <span>{nav.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
