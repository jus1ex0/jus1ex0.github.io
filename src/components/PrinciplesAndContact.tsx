import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin, Send, Clock } from 'lucide-react';
import { CONTACTS, type SiteContent } from '../data/content';
import { JuslexLogo } from './JuslexLogo';

interface PrinciplesAndContactProps {
  principles: SiteContent['principlesSection'];
  contact: SiteContent['contactSection'];
  footer: SiteContent['footer'];
  nav: SiteContent['nav'];
}

function useKalugaTime() {
  const [timeStr, setTimeStr] = useState(() => formatKalugaTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeStr(formatKalugaTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return timeStr;
}

function formatKalugaTime(): string {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Europe/Moscow',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'UTC+3';
  }
}

export function PrinciplesAndContact({
  principles,
  contact,
  footer,
  nav,
}: PrinciplesAndContactProps) {
  const [copiedKey, setCopiedKey] = useState<'tg' | 'email' | null>(null);
  const kalugaTime = useKalugaTime();

  const handleCopy = async (key: 'tg' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

  return (
    <>
      {/* Principles — clean editorial 3-column hairline strip */}
      <section
        id="principles"
        className="relative py-14 sm:py-16 scroll-mt-16 border-t border-[var(--border)]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <h2 className="section-title text-[var(--ink)]">{principles.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[var(--border)] divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
            {principles.items.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.08 }}
                className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-[var(--accent)]">
                  [{item.index}]
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-2)] m-0">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section
        id="contact"
        className="relative py-14 sm:py-16 scroll-mt-16 border-t border-[var(--border)]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
              e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
            }}
            className="arch-panel cad-corners spotlight-card p-7 sm:p-10 lg:p-11 relative"
          >
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left side: Message & direct CTA */}
              <div className="lg:col-span-6 space-y-5">
                <h2 className="section-title text-[var(--ink)]">{contact.title}</h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-[var(--ink-2)] max-w-xl">
                  {contact.lead}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href={CONTACTS.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 chamfer-btn text-sm font-medium bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90 transition-opacity"
                  >
                    <Send className="w-4 h-4" />
                    <span>{contact.directCta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href={CONTACTS.emailUrl}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium border border-[var(--border-strong)] bg-[var(--surface-inset)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[var(--accent)]" />
                    <span>{CONTACTS.email}</span>
                  </motion.a>
                </div>

                <p className="text-xs font-mono text-[var(--muted)] pt-1">
                  {contact.note}
                </p>
              </div>

              {/* Right side: Direct channels + status & Kaluga clock */}
              <div className="lg:col-span-6 space-y-3.5">
                {/* Telegram copy card */}
                <div className="p-4 sm:p-5 arch-inset flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 border border-[var(--border)] bg-[var(--surface-solid)] flex items-center justify-center text-[var(--accent)] shrink-0">
                      <Send className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--muted)]">
                        {contact.telegramLabel}
                      </div>
                      <a
                        href={CONTACTS.telegramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-base font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors truncate block"
                      >
                        {CONTACTS.telegramHandle}
                      </a>
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleCopy('tg', CONTACTS.telegramHandle)}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface-solid)] text-xs font-mono text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                  >
                    {copiedKey === 'tg' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--status)]" />
                        <span>{contact.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{contact.copyLabel}</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Email copy card */}
                <div className="p-4 sm:p-5 arch-inset flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 border border-[var(--border)] bg-[var(--surface-solid)] flex items-center justify-center text-[var(--accent)] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--muted)]">
                        {contact.emailLabel}
                      </div>
                      <a
                        href={CONTACTS.emailUrl}
                        className="text-base font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors truncate block"
                      >
                        {CONTACTS.email}
                      </a>
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleCopy('email', CONTACTS.email)}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface-solid)] text-xs font-mono text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--status)]" />
                        <span>{contact.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{contact.copyLabel}</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Metadata row: Location, Live Clock, Availability */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-0.5">
                  <div className="p-4 arch-inset space-y-1.5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--muted)]">
                      <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>{contact.locationLabel}</span>
                    </div>
                    <div className="text-sm font-medium text-[var(--ink)]">
                      {contact.locationValue}
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-[var(--accent)]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{kalugaTime}</span>
                      <span className="text-[var(--muted)] text-[10px]">MSK</span>
                    </div>
                  </div>

                  <div className="p-4 arch-inset space-y-1.5">
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--muted)]">
                      {contact.availabilityLabel}
                    </div>
                    <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink)]">
                      <span className="status-dot shrink-0" />
                      <span>{contact.availabilityValue}</span>
                    </div>
                    <div className="text-xs text-[var(--muted)]">{contact.formatValue}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] py-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <JuslexLogo showWordmark={false} size="sm" />
            <div>
              <div className="text-sm font-semibold text-[var(--ink)]">{footer.name}</div>
              <div className="text-xs font-mono text-[var(--muted)]">{footer.role}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-[var(--ink-2)]">
            <a href="#skills" className="hover:text-[var(--accent)] transition-colors">
              {nav.skills}
            </a>
            <a href="#projects" className="hover:text-[var(--accent)] transition-colors">
              {nav.projects}
            </a>
            <a href="#trajectory" className="hover:text-[var(--accent)] transition-colors">
              {nav.trajectory}
            </a>
            <a href="#contact" className="hover:text-[var(--accent)] transition-colors">
              {nav.contact}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-[var(--muted)]">{footer.copyright}</span>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface)] text-xs font-mono text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
              aria-label={footer.backToTop}
            >
              <span>{footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
