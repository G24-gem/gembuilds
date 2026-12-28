import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Plus } from 'lucide-react';
import {
  BEYOND_CODE,
  CONTACT_LINKS,
  EDUCATION,
  MORE_WORK,
  NOTES_STORAGE_KEY,
  PROFILE,
  THEME_STORAGE_KEY,
  THEMES,
  WORK,
  type ThemeId,
} from './data/portfolio';
import {
  formatLagosTime,
  getThemeById,
  resolveVisibleProjects,
  validateQuickNote,
} from './utils/portfolio';
import { AsciiDog } from './components/AsciiDog';
import { SocialIcon } from './components/BrandIcons';
import { CinematicArrow } from './components/CinematicLink';
import { StackMarquee } from './components/StackMarquee';
import { ResumeModal } from './components/ResumeModal';

interface SavedNote {
  name: string;
  contact: string;
  message: string;
  createdAt: string;
}

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      return getThemeById(window.localStorage.getItem(THEME_STORAGE_KEY)).id;
    } catch {
      return 'dark';
    }
  });
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [openInsights, setOpenInsights] = useState<string | null>(null);
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteForm, setNoteForm] = useState({ name: '', contact: '', message: '' });
  const [noteError, setNoteError] = useState<string | null>(null);
  const [noteSubmitted, setNoteSubmitted] = useState(false);
  const [savedNotesCount, setSavedNotesCount] = useState<number>(() => {
    try {
      const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  });
  const [lagosTime, setLagosTime] = useState(() => formatLagosTime());
  const containerRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copiedTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  };

  // Sync theme to localStorage and body background for crisp overscroll
  useEffect(() => {
    const active = getThemeById(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, active.id);
    } catch {
      // Ignore storage errors (e.g. private browsing)
    }
    const bgColor = (active.vars as Record<string, string>)['--bg'];
    if (bgColor) {
      document.body.style.backgroundColor = bgColor;
    }
  }, [theme]);

  // Live ticking Lagos, Nigeria clock
  useEffect(() => {
    const interval = window.setInterval(() => {
      setLagosTime(formatLagosTime());
    }, 15000);
    return () => window.clearInterval(interval);
  }, []);

  // Scroll-triggered reveals with immediate fallback for reduced motion
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const elements = root.querySelectorAll('[data-reveal]');
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.setAttribute('data-reveal', 'in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async (contextMessage?: string) => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    showToast(contextMessage || `Copied ${PROFILE.email}`);
    if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateQuickNote(noteForm);
    if (!result.valid || !result.sanitized) {
      setNoteError(result.error || 'Please enter a valid message.');
      return;
    }

    setNoteError(null);
    const savedEntry: SavedNote = result.sanitized;

    try {
      const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
      const existing: SavedNote[] = raw ? JSON.parse(raw) : [];
      const next = Array.isArray(existing) ? [savedEntry, ...existing] : [savedEntry];
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(next));
      setSavedNotesCount(next.length);
    } catch {
      setSavedNotesCount((prev) => prev + 1);
    }

    setNoteSubmitted(true);
    setNoteForm({ name: '', contact: '', message: '' });
    showToast('Note saved locally');
  };

  const toggleProject = (index: string) => {
    setOpenProject((prev) => (prev === index ? null : index));
  };

  const toggleInsights = (index: string) => {
    setOpenInsights((prev) => (prev === index ? null : index));
  };

  const visibleProjects = resolveVisibleProjects(WORK, MORE_WORK, showMoreProjects);
  const activeTheme = getThemeById(theme);

  return (
    <div
      ref={containerRef}
      style={activeTheme.vars}
      data-theme={activeTheme.id}
      className="theme-surface min-h-screen w-full bg-[var(--bg)] text-[var(--ink)] antialiased selection:bg-[var(--selection-bg)] selection:text-[var(--selection-ink)]"
    >
      <main className="mx-auto box-border max-w-[660px] px-6 pt-[clamp(64px,9vw,112px)] pb-16">
        {/* ================================================================
         * 1. HEADER & INTRO
         * ================================================================ */}
        <header className="flex flex-col gap-1.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
              <h1 className="m-0 whitespace-nowrap text-[20px] font-semibold leading-[1.18] tracking-[-0.03em] text-[var(--ink)] sm:text-[28px]">
                {PROFILE.greeting}
              </h1>
              <AsciiDog />
            </div>

            {/* Minimalist Theme Switcher */}
            <div
              role="group"
              aria-label="Theme switcher"
              className="theme-surface mt-1 flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1 sm:mt-1.5"
            >
              {Object.values(THEMES).map((t) => {
                const isActive = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    aria-label={`Switch to ${t.label} theme`}
                    aria-pressed={isActive}
                    title={t.label}
                    className={`relative flex h-5 w-5 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] ${
                      isActive ? 'scale-105' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span
                      className="block h-3 w-3 rounded-full border transition-all duration-200"
                      style={{
                        backgroundColor: t.swatch,
                        borderColor: isActive ? 'var(--accent)' : t.ring,
                        boxShadow: isActive ? '0 0 0 1.5px var(--accent)' : 'none',
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <p className="m-0 text-[14px] text-[var(--muted)]">{PROFILE.subtitle}</p>
        </header>

        <div className="mt-8 flex flex-col gap-4">
          <p className="m-0 text-[16px] leading-[1.68] text-[var(--ink)] sm:text-[17px]">
            {PROFILE.intro.lead}
          </p>
          <p className="m-0 text-[15px] leading-[1.7] text-[var(--muted)]">
            {PROFILE.intro.body}
          </p>
          <p className="m-0 text-[15px] leading-[1.7] text-[var(--muted)]">
            {PROFILE.intro.extraPrefix}
            <span className="relative mx-0.5 inline-block px-2 py-0.5 font-medium text-[var(--ink)]">
              {PROFILE.intro.circledWord}
              <svg
                viewBox="0 0 156 42"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 -left-1.5 -right-1.5 -top-1 h-[calc(100%+8px)] w-[calc(100%+12px)]"
              >
                <path
                  d="M22,7 C60,1 132,2 148,16 C158,26 134,37 78,39 C26,40 4,31 5,20 C6,10 28,5 56,4"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="oval-stroke"
                />
              </svg>
            </span>
            {PROFILE.intro.extraSuffix}
          </p>
        </div>

        {/* Cinematic Social Navigation */}
        <nav
          aria-label="Links"
          className="mt-7 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[13.5px] sm:gap-x-5 sm:text-[14px]"
        >
          {PROFILE.navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              onClick={
                link.isResume
                  ? (e) => {
                      e.preventDefault();
                      setResumeOpen(true);
                    }
                  : undefined
              }
              className="cinematic-link cinematic-underline group inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[var(--ink)] transition-colors duration-200 hover:text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              <SocialIcon
                name={link.icon}
                size={14}
                className="text-[var(--muted)] transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:text-[var(--ink)]"
              />
              <span>{link.label}</span>
              <CinematicArrow
                size={13}
                className="text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--accent)]"
              />
            </a>
          ))}
        </nav>

        {/* ================================================================
         * 2. SELECTED WORK
         * ================================================================ */}
        <section id="work" data-reveal="out" aria-labelledby="work-title" className="mt-20">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 id="work-title" className="m-0 text-[13px] font-medium text-[var(--muted)]">
              Selected work
            </h2>
            <span className="font-mono text-[11px] tabular-nums text-[var(--subtle)]">
              {String(visibleProjects.length).padStart(2, '0')} projects
            </span>
          </div>

          <div className="border-t border-[var(--border)]">
            {visibleProjects.map((project) => {
              const isOpen = openProject === project.index;
              const isInsightsOpen = openInsights === project.index;
              return (
                <article
                  key={project.index}
                  data-open={isOpen ? 'true' : 'false'}
                  className="project-row border-b border-[var(--border)] py-5 transition-colors duration-300 hover:bg-[var(--surface-hover)]/45 -mx-3 px-3 rounded-sm"
                >
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => toggleProject(project.index)}
                      aria-expanded={isOpen}
                      className="group flex flex-1 cursor-pointer items-center gap-4 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded-sm"
                    >
                      <span className="font-mono text-[12px] tabular-nums text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                        {project.index}
                      </span>
                      <span className="cinematic-underline text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                        {project.name}
                      </span>
                      <Plus
                        size={13}
                        strokeWidth={2}
                        aria-hidden="true"
                        className={`ml-0.5 text-[var(--subtle)] transition-all duration-300 ease-out group-hover:text-[var(--ink)] ${
                          isOpen ? 'rotate-45 text-[var(--accent)]' : ''
                        }`}
                      />
                    </button>

                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cinematic-link group inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[13px] font-medium text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
                      >
                        <span>Live</span>
                        <CinematicArrow
                          size={13}
                          className="text-[var(--subtle)] group-hover:text-[var(--accent)]"
                        />
                      </a>
                    ) : (
                      <span className="shrink-0 whitespace-nowrap text-[12px] text-[var(--subtle)]">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 pl-8 text-[14px] leading-[1.62] text-[var(--muted)]">
                    {project.description}
                  </p>
                  <p className="mt-1.5 pl-8 font-mono text-[11.5px] tracking-[-0.01em] text-[var(--subtle)]">
                    {project.stack}
                  </p>

                  {project.insights && (
                    <div className="mt-2.5 pl-8">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] leading-[1.5]">
                        <span className="font-medium tabular-nums text-[var(--ink)]">
                          {project.insights.summary.visitorsValue}
                        </span>
                        <span className="text-[var(--muted)]">
                          {project.insights.summary.visitorsLabel}
                        </span>
                        <span aria-hidden="true" className="text-[var(--subtle)]">
                          ·
                        </span>
                        <span className="font-medium tabular-nums text-[var(--ink)]">
                          {project.insights.summary.actionsValue}
                        </span>
                        <span className="text-[var(--muted)]">
                          {project.insights.summary.actionsLabel}
                        </span>
                        <span aria-hidden="true" className="text-[var(--subtle)]">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleInsights(project.index)}
                          aria-expanded={isInsightsOpen}
                          className="group inline-flex cursor-pointer items-center gap-1 rounded-sm font-medium text-[var(--ink)] transition-colors duration-200 hover:text-[var(--accent)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
                        >
                          <span className="underline decoration-[var(--underline)] underline-offset-4 transition-colors duration-200 group-hover:decoration-[var(--accent)]">
                            Insights
                          </span>
                          {isInsightsOpen ? (
                            <ArrowUp
                              size={12.5}
                              strokeWidth={1.9}
                              aria-hidden="true"
                              className="text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--accent)]"
                            />
                          ) : (
                            <ArrowDown
                              size={12.5}
                              strokeWidth={1.9}
                              aria-hidden="true"
                              className="text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--accent)]"
                            />
                          )}
                        </button>
                      </div>

                      <div className="accordion-content" data-open={isInsightsOpen ? 'true' : 'false'}>
                        <div className="accordion-inner">
                          <div className="mt-4 pt-1">
                            <p className="m-0 mb-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--muted)]">
                              {project.insights.snapshotLabel}
                            </p>
                            <div className="divide-y divide-[var(--border)]">
                              {project.insights.metrics.map((metric) => (
                                <div
                                  key={metric.label}
                                  className="flex items-baseline justify-between gap-4 py-2.5 text-[13px]"
                                >
                                  <div className="min-w-0 leading-[1.45]">
                                    <span className="text-[var(--muted)]">{metric.label}</span>
                                    {metric.sublabel && (
                                      <>
                                        {' '}
                                        <span className="text-[var(--subtle)]">
                                          {metric.sublabel}
                                        </span>
                                      </>
                                    )}
                                  </div>
                                  <div className="flex shrink-0 items-baseline gap-2 font-medium tabular-nums">
                                    <span className="text-[var(--ink)]">{metric.value}</span>
                                    {metric.delta && (
                                      <span className="text-[11.5px] font-normal text-[var(--subtle)]">
                                        {metric.delta}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Smooth inline accordion */}
                  <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                    <div className="accordion-inner">
                      <div className="mt-4 ml-8 space-y-2.5 border-t border-[var(--border-soft)] pt-3.5 text-[13px] leading-[1.65] text-[var(--muted)]">
                        <p className="m-0">
                          <span className="font-semibold text-[var(--ink)]">Problem:</span>{' '}
                          {project.details.problem}
                        </p>
                        <p className="m-0">
                          <span className="font-semibold text-[var(--ink)]">Contribution:</span>{' '}
                          {project.details.contribution}
                        </p>
                        <p className="m-0">
                          <span className="font-semibold text-[var(--ink)]">Notes:</span>{' '}
                          {project.details.notes}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px]">
            <button
              type="button"
              onClick={() => setShowMoreProjects((prev) => !prev)}
              className="cinematic-underline inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-medium text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              <span>{showMoreProjects ? 'Show fewer projects' : 'Show more projects'}</span>
              {showMoreProjects ? (
                <ArrowUp size={13} strokeWidth={1.9} className="text-[var(--muted)]" />
              ) : (
                <ArrowDown size={13} strokeWidth={1.9} className="text-[var(--muted)]" />
              )}
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinematic-link group inline-flex items-center gap-1 whitespace-nowrap text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              <span>See all projects on GitHub</span>
              <CinematicArrow
                size={13}
                className="group-hover:text-[var(--accent)]"
              />
            </a>
          </div>
        </section>

        {/* ================================================================
         * 3. STACK (SEAMLESS INFINITE HORIZONTAL MARQUEE, REAL LOGOS)
         * ================================================================ */}
        <section id="stack" data-reveal="out" aria-labelledby="stack-title" className="mt-20">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h2 id="stack-title" className="m-0 text-[13px] font-medium text-[var(--muted)]">
              Stack
            </h2>
            <span className="text-[12px] text-[var(--subtle)]">Hover to pause</span>
          </div>

          <StackMarquee />
        </section>

        {/* ================================================================
         * 4. EDUCATION (VERTICAL HAIRLINE TIMELINE)
         * ================================================================ */}
        <section
          id="education"
          data-reveal="out"
          aria-labelledby="education-title"
          className="mt-20"
        >
          <h2
            id="education-title"
            className="m-0 mb-6 text-[13px] font-medium text-[var(--muted)]"
          >
            Education
          </h2>

          <div className="relative pl-6">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[4.5px] top-2 w-px bg-[var(--border)]"
            />

            <div className="space-y-7">
              {EDUCATION.map((edu) => (
                <div key={edu.school} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 top-1.5 h-[10px] w-[10px] rounded-full border ${
                      edu.current
                        ? 'border-[var(--accent)] bg-[var(--accent)]'
                        : 'border-[var(--muted)] bg-[var(--bg)]'
                    }`}
                  />

                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="text-[12px] font-medium text-[var(--muted)]">
                      {edu.level}
                    </span>
                    <span className="font-mono text-[12px] tabular-nums text-[var(--muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="m-0 mt-1 text-[15px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                    {edu.school}
                  </p>
                  <p className="m-0 mt-0.5 text-[14px] text-[var(--muted)]">{edu.credential}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
         * 5. BEYOND CODE
         * ================================================================ */}
        <section
          id="beyond-code"
          data-reveal="out"
          aria-labelledby="beyond-code-title"
          className="mt-20"
        >
          <h2
            id="beyond-code-title"
            className="m-0 mb-3 text-[13px] font-medium text-[var(--muted)]"
          >
            Beyond code
          </h2>
          <p className="m-0 mb-4 text-[15px] leading-[1.7] text-[var(--muted)]">
            Outside backend code I write technical threads, explore AI workflows, and build in
            public.
          </p>

          <div className="border-t border-[var(--border)]">
            {BEYOND_CODE.map((item) => (
              <div
                key={item.label}
                className="group flex flex-col gap-1 border-b border-[var(--border)] py-3.5 text-[14px] sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-[var(--muted)]">{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="cinematic-link cinematic-underline inline-flex items-center gap-1.5 self-start whitespace-nowrap font-medium text-[var(--ink)] sm:self-auto focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
                  >
                    <SocialIcon
                      name={item.icon}
                      size={13}
                      className="text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--ink)]"
                    />
                    <span>{item.value}</span>
                    <CinematicArrow
                      size={13}
                      className="text-[var(--muted)] group-hover:text-[var(--accent)]"
                    />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
                    <SocialIcon name={item.icon} size={14} className="text-[var(--muted)]" />
                    <span>{item.value}</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 6. CONTACT & CTA
         * ================================================================ */}
        <section id="contact" data-reveal="out" aria-labelledby="contact-title" className="mt-20">
          <h2
            id="contact-title"
            className="m-0 max-w-[460px] text-[22px] font-semibold leading-[1.3] tracking-[-0.025em] text-balance text-[var(--ink)] sm:text-[25px]"
          >
            If you&apos;re building something meaningful, let&apos;s work together.
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="cinematic-link cta-sheen inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--btn-ink)] transition-transform duration-200 hover:opacity-95 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <span>Email me</span>
              <CinematicArrow size={13} />
            </a>
            <a
              href={PROFILE.bookCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinematic-link inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-[13px] font-medium text-[var(--ink)] transition-all duration-200 hover:border-[var(--ink)] hover:bg-[var(--surface)] active:scale-[0.98] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              <span>Book a call</span>
              <CinematicArrow size={13} className="text-[var(--muted)]" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                setResumeOpen(true);
              }}
              className="cinematic-link cinematic-underline inline-flex items-center gap-1.5 whitespace-nowrap px-1 text-[13px] font-medium text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              <span>Resume</span>
              <CinematicArrow size={13} className="text-[var(--muted)]" />
            </a>
          </div>

          {/* Collapsible quick note drawer */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                setNoteOpen((prev) => !prev);
                setNoteSubmitted(false);
                setNoteError(null);
              }}
              aria-expanded={noteOpen}
              className="cinematic-underline inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              <span>Not an email person? Leave a quick note</span>
              {noteOpen ? (
                <ArrowUp size={13} strokeWidth={1.8} />
              ) : (
                <ArrowDown size={13} strokeWidth={1.8} />
              )}
            </button>

            <div className="accordion-content" data-open={noteOpen ? 'true' : 'false'}>
              <div className="accordion-inner">
                <form
                  onSubmit={handleNoteSubmit}
                  noValidate
                  className="mt-4 space-y-3 border-b border-t border-[var(--border)] py-4"
                >
                  {noteSubmitted ? (
                    <div className="flex flex-col gap-2 text-[13px] text-[var(--ink)] sm:flex-row sm:items-center sm:justify-between">
                      <p className="m-0 leading-[1.6]">
                        Note saved locally ({savedNotesCount} total). Thanks for reaching out. You
                        can also email{' '}
                        <button
                          type="button"
                          onClick={() => handleCopyEmail()}
                          className="cursor-pointer underline decoration-[var(--underline)] underline-offset-4 hover:decoration-[var(--ink)]"
                        >
                          {PROFILE.email}
                        </button>{' '}
                        directly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setNoteSubmitted(false)}
                        className="shrink-0 cursor-pointer self-start text-[12px] font-medium text-[var(--muted)] underline underline-offset-4 hover:text-[var(--ink)] sm:self-auto"
                      >
                        Send another
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="note-name" className="sr-only">
                            Name
                          </label>
                          <input
                            id="note-name"
                            type="text"
                            placeholder="Name"
                            value={noteForm.name}
                            onChange={(e) => setNoteForm({ ...noteForm, name: e.target.value })}
                            className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--subtle)] transition-colors focus:border-[var(--ink)] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="note-contact" className="sr-only">
                            Email or handle
                          </label>
                          <input
                            id="note-contact"
                            type="text"
                            placeholder="Email or handle"
                            value={noteForm.contact}
                            onChange={(e) =>
                              setNoteForm({ ...noteForm, contact: e.target.value })
                            }
                            className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--subtle)] transition-colors focus:border-[var(--ink)] focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="note-message" className="sr-only">
                          Quick note
                        </label>
                        <textarea
                          id="note-message"
                          rows={3}
                          placeholder="Write a quick note..."
                          value={noteForm.message}
                          onChange={(e) => {
                            setNoteForm({ ...noteForm, message: e.target.value });
                            if (noteError) setNoteError(null);
                          }}
                          className="w-full resize-none rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--subtle)] transition-colors focus:border-[var(--ink)] focus:outline-none"
                        />
                      </div>
                      {noteError && (
                        <p role="alert" className="m-0 text-[12px] text-[var(--accent)]">
                          {noteError}
                        </p>
                      )}
                      <button
                        type="submit"
                        className="cursor-pointer rounded-full bg-[var(--btn-bg)] px-4 py-1.5 text-[12px] font-semibold text-[var(--btn-ink)] transition-transform duration-150 hover:opacity-90 active:scale-[0.98]"
                      >
                        Send note
                      </button>
                    </>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Hairline-divided contact links table with crisp icons */}
          <div className="mt-8 border-t border-[var(--border)]">
            {CONTACT_LINKS.map((item) => (
              <div
                key={item.label}
                className="group -mx-3 flex items-center justify-between gap-4 rounded-sm border-b border-[var(--border)] px-3 py-3.5 text-[14px] transition-colors duration-200 hover:bg-[var(--surface-hover)]/45"
              >
                <span className="inline-flex items-center gap-2.5 text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--ink)]">
                  <SocialIcon
                    name={item.icon}
                    size={15}
                    className="text-[var(--subtle)] transition-all duration-300 group-hover:scale-110 group-hover:text-[var(--ink)]"
                  />
                  <span>{item.label}</span>
                </span>
                {item.isCopyEmail ? (
                  <button
                    type="button"
                    onClick={() => handleCopyEmail()}
                    className="cinematic-link inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-medium text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
                  >
                    <span>{item.value}</span>
                    {copiedEmail ? (
                      <span className="inline-flex items-center gap-1 text-[12px] text-[var(--accent)]">
                        <Check size={13} strokeWidth={2.2} />
                        Copied
                      </span>
                    ) : (
                      <CinematicArrow
                        size={13}
                        className="text-[var(--muted)] group-hover:text-[var(--accent)]"
                      />
                    )}
                  </button>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cinematic-link cinematic-underline inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
                  >
                    <span>{item.value}</span>
                    <CinematicArrow
                      size={13}
                      className="text-[var(--muted)] group-hover:text-[var(--accent)]"
                    />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 7. FOOTER
         * ================================================================ */}
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-2 pt-4 text-[12px] text-[var(--muted)]">
          <span className="font-mono tabular-nums">{lagosTime}</span>
          <span>© 2026 Gem Akinbo</span>
        </footer>
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Non-intrusive bottom toast for copy/note feedback */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[12px] font-medium text-[var(--ink)] shadow-lg transition-all duration-300 ease-out ${
          toastMessage ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        {toastMessage}
      </div>
    </div>
  );
}
