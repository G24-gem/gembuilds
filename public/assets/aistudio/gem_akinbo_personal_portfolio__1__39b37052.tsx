import React, { useState, useEffect, useRef } from 'react';

/* ============================================================================
 * CENTRALIZED PORTFOLIO DATA — Edit these constants to update the site
 * ============================================================================ */

const THEMES = {
  dark: {
    id: 'dark',
    label: 'Dark',
    swatch: '#0E0E0E',
    ring: '#3A3A36',
    vars: {
      '--bg': '#0E0E0E',
      '--surface': '#161615',
      '--ink': '#EDEDEC',
      '--muted': '#888884',
      '--subtle': '#6B6B67',
      '--border': '#222220',
      '--border-soft': '#1A1A18',
      '--underline': '#383834',
      '--accent': '#E06C50',
      '--btn-bg': '#EDEDEC',
      '--btn-ink': '#0E0E0E',
      '--selection-bg': '#EDEDEC',
      '--selection-ink': '#0E0E0E',
    },
  },
  paper: {
    id: 'paper',
    label: 'Paper',
    swatch: '#FAF9F6',
    ring: '#CFCBC2',
    vars: {
      '--bg': '#FAF9F6',
      '--surface': '#F2F0EA',
      '--ink': '#141413',
      '--muted': '#666560',
      '--subtle': '#8A8882',
      '--border': '#E6E4DE',
      '--border-soft': '#EFEDE7',
      '--underline': '#CFCBC2',
      '--accent': '#D95338',
      '--btn-bg': '#141413',
      '--btn-ink': '#FAF9F6',
      '--selection-bg': '#141413',
      '--selection-ink': '#FAF9F6',
    },
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight',
    swatch: '#0D1117',
    ring: '#30363D',
    vars: {
      '--bg': '#0D1117',
      '--surface': '#161B22',
      '--ink': '#E6EDF3',
      '--muted': '#8B949E',
      '--subtle': '#6E7681',
      '--border': '#21262D',
      '--border-soft': '#191E25',
      '--underline': '#30363D',
      '--accent': '#3FB950',
      '--btn-bg': '#E6EDF3',
      '--btn-ink': '#0D1117',
      '--selection-bg': '#E6EDF3',
      '--selection-ink': '#0D1117',
    },
  },
};

const THEME_STORAGE_KEY = 'gem-portfolio-theme';

const PROFILE = {
  name: 'Gem Akinbo',
  greeting: "Hi, I'm Gem Akinbo.",
  subtitle: 'Backend Engineer · Nigeria',
  email: 'hello@gemakinbo.dev',
  githubUrl: 'https://github.com/gemakinbo', // Editable placeholder
  linkedinUrl: 'https://linkedin.com/in/gemakinbo', // Editable placeholder
  xHandle: '@Gem_Akinbo',
  xUrl: 'https://x.com/Gem_Akinbo',
  bookCallUrl: '#contact', // Editable placeholder (e.g. Cal.com link)
  resumeUrl: '#resume', // Editable placeholder (point to hosted CV PDF)
  intro: {
    lead: 'I love building cool stuff, breaking things, and figuring out how they work.',
    body: "I'm a backend engineer who builds complete, working products—from scalable APIs and relational databases to the infrastructure behind them.",
    extraPrefix: "I'm also ",
    circledWord: 'systems-minded',
    extraSuffix:
      ' — I care about first-principles engineering, writing about what I learn, and shipping useful software.',
  },
  navLinks: [
    { label: 'GitHub', href: 'https://github.com/gemakinbo', external: true },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/gemakinbo', external: true },
    { label: 'X', href: 'https://x.com/Gem_Akinbo', external: true },
    { label: 'Resume ↗', href: '#resume', external: false, isResume: true },
  ],
};

const WORK = [
  {
    index: '01',
    name: 'MapsByFUTA',
    status: 'Live ↗',
    href: 'https://mapsbyfuta.xyz',
    description:
      'Campus navigation web app that helps FUTA students find buildings, offices, and lecture halls.',
    stack: 'React · Supabase · OpenStreetMap · Leaflet',
    details: {
      problem:
        'Navigating a large university campus is difficult for new students and visitors searching for specific lecture halls, offices, and local spots.',
      contribution:
        'Architected the relational backend schema, Supabase integration, and campus waypoint data flow.',
      notes:
        'Metrics pending final confirmation: ~600+ mapped waypoints and ~10,000+ page views.',
    },
  },
  {
    index: '02',
    name: 'MailGPT',
    status: 'Prototype',
    href: '',
    description:
      'An AI-powered email management agent integrating language models and Gmail authentication.',
    stack: 'Node.js · Express · Gmail API · AI',
    details: {
      problem:
        'Handling repetitive email threads and disputes manually takes time without structured automation and human oversight.',
      contribution:
        'Built Express REST routes, Gmail authentication/polling integration, and LLM workflow orchestration.',
      notes: 'Experimental prototype exploring automated drafting and approval-gated replies.',
    },
  },
  {
    index: '03',
    name: 'Sweeger',
    status: 'Live ↗',
    href: 'https://sweeger.buzz',
    description:
      'Collaborative live sports and watch-along platform exploring real-time rooms and synchronized viewing.',
    stack: 'Node.js · Express · Supabase · Clerk',
    details: {
      problem:
        'Coordinating live match rooms, authenticated users, and real-time viewing state smoothly during peak events.',
      contribution:
        'Engineered the Node.js/Express backend with Clerk authentication and Supabase persistence.',
      notes: 'Focused on clean room state management and reliable session handling.',
    },
  },
  {
    index: '04',
    name: 'Click-n-Send',
    status: 'Editable',
    href: '',
    description:
      'Editable placeholder project — functionality and technical details to be confirmed.',
    stack: 'TBD',
    details: {
      problem: 'Placeholder: Describe the problem Click-n-Send solves once finalized.',
      contribution: 'Placeholder: Add your specific role and engineering contributions.',
      notes: 'Placeholder: Add architecture details, live URL, or GitHub link when ready.',
    },
  },
];

const MORE_WORK = [
  {
    index: '05',
    name: 'YouTube Audio Tightener',
    status: 'Local tool',
    href: '',
    description:
      'Local Python post-production pipeline using yt-dlp, faster-whisper, auto-editor, and FFmpeg to calibrate pacing and remove dead air.',
    stack: 'Python · yt-dlp · faster-whisper · FFmpeg',
    details: {
      problem:
        'Manual silence trimming and pacing edits on raw voiceovers take significant post-production time.',
      contribution: 'Built the automated CLI pipeline tying transcription and audio editing together.',
      notes: 'Runs completely locally for fast iteration on explainer videos.',
    },
  },
];

const STACK_ITEMS = [
  { name: 'JavaScript', glyph: 'JS' },
  { name: 'TypeScript', glyph: 'TS' },
  { name: 'Node.js', glyph: 'No' },
  { name: 'Express', glyph: 'Ex' },
  { name: 'PostgreSQL', glyph: 'PG' },
  { name: 'Supabase', glyph: 'SB' },
  { name: 'React', glyph: 'Re' },
  { name: 'Git', glyph: 'Gi' },
  { name: 'SQL', glyph: 'SQ' },
];

const EDUCATION = [
  {
    level: 'SECONDARY · JUNIOR & SENIOR',
    period: '2019 – 2025',
    school: 'Secondary School (Editable)',
    credential: 'WAEC / NECO',
    current: false,
  },
  {
    level: 'TERTIARY',
    period: '2025 – 2030',
    school: 'Federal University of Technology, Akure',
    credential: 'Undergraduate · Computer Science (Editable)',
    current: true,
  },
];

const BEYOND_CODE = [
  {
    label: 'Writing & build-in-public',
    value: '@Gem_Akinbo ↗',
    href: 'https://x.com/Gem_Akinbo',
    external: true,
  },
  {
    label: 'Audio & video pipelines',
    value: 'YouTube Audio Tightener (Python / FFmpeg)',
    href: '',
    external: false,
  },
];

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: 'hello@gemakinbo.dev',
    href: 'mailto:hello@gemakinbo.dev',
    isCopyEmail: true,
  },
  {
    label: 'GitHub',
    value: '@gemakinbo',
    href: 'https://github.com/gemakinbo',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'gemakinbo',
    href: 'https://linkedin.com/in/gemakinbo',
    external: true,
  },
  {
    label: 'X',
    value: '@Gem_Akinbo',
    href: 'https://x.com/Gem_Akinbo',
    external: true,
  },
];

/* ============================================================================
 * HELPERS
 * ============================================================================ */

function getLagosTime() {
  try {
    const formatted = new Intl.DateTimeFormat('en-NG', {
      timeZone: 'Africa/Lagos',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
      .format(new Date())
      .replace(/\s+/g, '')
      .toLowerCase();
    return `${formatted} in Lagos, Nigeria`;
  } catch {
    return 'Lagos, Nigeria';
  }
}

/* ============================================================================
 * MAIN COMPONENT
 * ============================================================================ */

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved && THEMES[saved] ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [openProject, setOpenProject] = useState(null);
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteForm, setNoteForm] = useState({ name: '', contact: '', message: '' });
  const [noteSubmitted, setNoteSubmitted] = useState(false);
  const [lagosTime, setLagosTime] = useState(() => getLagosTime());
  const containerRef = useRef(null);

  // Persist selected theme in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors (e.g. private mode)
    }
  }, [theme]);

  // Load crisp Inter typography & set document title
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap';
    document.head.appendChild(link);
    document.title = 'Gem Akinbo — Backend Engineer';
    return () => {
      if (link.parentNode) link.parentNode.removeChild(link);
    };
  }, []);

  // Live ticking Lagos, Nigeria clock
  useEffect(() => {
    const interval = setInterval(() => {
      setLagosTime(getLagosTime());
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // Scroll-triggered IntersectionObserver reveals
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
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (!noteForm.message.trim()) return;
    setNoteSubmitted(true);
    setNoteForm({ name: '', contact: '', message: '' });
  };

  const toggleProject = (index) => {
    setOpenProject((prev) => (prev === index ? null : index));
  };

  const visibleProjects = showMoreProjects ? [...WORK, ...MORE_WORK] : WORK;
  const activeTheme = THEMES[theme] || THEMES.dark;

  return (
    <div
      ref={containerRef}
      style={{
        ...activeTheme.vars,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
      className="theme-root min-h-screen w-full bg-[var(--bg)] text-[var(--ink)] antialiased selection:bg-[var(--selection-bg)] selection:text-[var(--selection-ink)]"
    >
      <style>{`
        /* Smooth theme color transitions */
        .theme-root,
        .theme-root *,
        .theme-root *::before,
        .theme-root *::after {
          transition-property: background-color, border-color, color, fill, stroke;
          transition-duration: 0.28s;
          transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Subtle scroll-triggered reveals */
        [data-reveal] {
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        [data-reveal="in"] {
          opacity: 1;
          transform: translateY(0);
        }

        /* Hand-drawn terracotta oval stroke drawing itself */
        @keyframes drawOval {
          from { stroke-dashoffset: 320; }
          to { stroke-dashoffset: 0; }
        }
        .oval-stroke {
          stroke-dasharray: 320;
          stroke-dashoffset: 320;
          animation: drawOval 1.1s cubic-bezier(0.37, 0, 0.63, 1) 0.45s forwards;
        }

        /* Subtle floating/twinkling doodle next to headline */
        @keyframes gentleTwinkle {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.72; }
          50% { transform: translateY(-2px) rotate(5deg); opacity: 1; }
        }
        .doodle-float {
          animation: gentleTwinkle 4.2s ease-in-out infinite;
          transform-origin: center;
        }

        /* Smooth infinite horizontal marquee for tech stack */
        @keyframes stackMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: stackMarquee 26s linear infinite;
        }
        .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }

        /* Subtle arrow micro-nudge on hover */
        .arrow-link .arrow-glyph {
          display: inline-block;
          transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .arrow-link:hover .arrow-glyph {
          transform: translate(2px, -2px);
        }

        /* Smooth inline accordion */
        .accordion-content {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .accordion-content[data-open="true"] {
          grid-template-rows: 1fr;
        }
        .accordion-inner {
          overflow: hidden;
        }

        @media (prefers-reduced-motion: reduce) {
          .theme-root,
          .theme-root *,
          .theme-root *::before,
          .theme-root *::after {
            transition: none !important;
          }
          [data-reveal] {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
          .oval-stroke {
            stroke-dashoffset: 0 !important;
            animation: none !important;
          }
          .doodle-float {
            animation: none !important;
          }
          .marquee-track {
            animation: none !important;
          }
          .accordion-content {
            transition: none !important;
          }
        }
      `}</style>

      <main className="mx-auto box-border max-w-[640px] px-6 pt-[clamp(72px,10vw,120px)] pb-16">
        {/* ================================================================
         * 1. HEADER & INTRO
         * ================================================================ */}
        <header className="flex flex-col gap-1">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2">
              <h1 className="m-0 text-[24px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-[1.2] text-[var(--ink)]">
                {PROFILE.greeting}
              </h1>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="doodle-float shrink-0 text-[var(--accent)]"
              >
                <path
                  d="M12 3.5L13.3 9.2L18.5 11L13.3 12.8L12 18.5L10.7 12.8L5.5 11L10.7 9.2L12 3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="18.5" cy="5.5" r="1" fill="currentColor" />
              </svg>
            </div>

            {/* Minimalist Theme Switcher */}
            <div
              role="group"
              aria-label="Theme switcher"
              className="mt-1 flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-1"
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
                    className={`group relative flex h-4 w-4 items-center justify-center rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] ${
                      isActive ? 'scale-110' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span
                      className="block h-2.5 w-2.5 rounded-full border"
                      style={{
                        backgroundColor: t.swatch,
                        borderColor: isActive ? 'var(--accent)' : t.ring,
                        boxShadow: isActive ? '0 0 0 1px var(--accent)' : 'none',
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
          <p className="m-0 text-[16px] sm:text-[17px] leading-[1.65] text-[var(--ink)]">
            {PROFILE.intro.lead}
          </p>
          <p className="m-0 text-[15px] leading-[1.65] text-[var(--muted)]">
            {PROFILE.intro.body}
          </p>
          <p className="m-0 text-[15px] leading-[1.65] text-[var(--muted)]">
            {PROFILE.intro.extraPrefix}
            <span className="relative inline-block px-1 text-[var(--ink)]">
              {PROFILE.intro.circledWord}
              <svg
                viewBox="0 0 132 38"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -left-1.5 -right-1.5 -top-1 -bottom-1 h-[calc(100%+8px)] w-[calc(100%+12px)]"
              >
                <path
                  d="M18,7 C52,1 112,2 126,15 C135,24 114,34 66,35 C22,36 4,28 5,18 C6,10 24,5 48,4"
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

        <nav
          aria-label="Links"
          className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[14px]"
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
                      handleCopyEmail();
                    }
                  : undefined
              }
              className="arrow-link text-[var(--ink)] underline decoration-[var(--underline)] underline-offset-4 hover:decoration-[var(--ink)]"
            >
              {link.label.includes('↗') ? (
                <>
                  {link.label.replace(' ↗', '')}{' '}
                  <span className="arrow-glyph text-[var(--muted)]">↗</span>
                </>
              ) : (
                link.label
              )}
            </a>
          ))}
        </nav>

        {/* ================================================================
         * 2. SELECTED WORK
         * ================================================================ */}
        <section id="work" data-reveal="out" aria-labelledby="work-title" className="mt-20">
          <h2 id="work-title" className="m-0 mb-4 text-[13px] font-medium text-[var(--muted)]">
            Selected work
          </h2>

          <div className="border-t border-[var(--border)]">
            {visibleProjects.map((project) => {
              const isOpen = openProject === project.index;
              return (
                <div key={project.index} className="border-b border-[var(--border)] py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => toggleProject(project.index)}
                      aria-expanded={isOpen}
                      className="group flex items-baseline gap-4 text-left focus:outline-none"
                    >
                      <span className="font-mono text-[12px] tabular-nums text-[var(--muted)]">
                        {project.index}
                      </span>
                      <span className="text-[15px] font-medium text-[var(--ink)] decoration-[var(--underline)] underline-offset-4 group-hover:underline">
                        {project.name}
                      </span>
                    </button>

                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="arrow-link shrink-0 text-[13px] text-[var(--muted)] hover:text-[var(--ink)]"
                      >
                        Live <span className="arrow-glyph">↗</span>
                      </a>
                    ) : (
                      <span className="shrink-0 text-[13px] text-[var(--subtle)]">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 pl-8 text-[14px] leading-[1.6] text-[var(--muted)]">
                    {project.description}
                  </p>
                  <p className="mt-1.5 pl-8 text-[12px] text-[var(--subtle)]">{project.stack}</p>

                  {/* Smooth inline accordion */}
                  <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                    <div className="accordion-inner">
                      <div className="mt-4 ml-8 space-y-2 border-t border-[var(--border-soft)] pt-3 text-[13px] leading-[1.6] text-[var(--muted)]">
                        <p className="m-0">
                          <span className="font-medium text-[var(--ink)]">Problem:</span>{' '}
                          {project.details.problem}
                        </p>
                        <p className="m-0">
                          <span className="font-medium text-[var(--ink)]">Contribution:</span>{' '}
                          {project.details.contribution}
                        </p>
                        <p className="m-0">
                          <span className="font-medium text-[var(--ink)]">Notes:</span>{' '}
                          {project.details.notes}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px]">
            <button
              type="button"
              onClick={() => setShowMoreProjects((prev) => !prev)}
              className="text-[var(--ink)] underline decoration-[var(--underline)] underline-offset-4 hover:decoration-[var(--ink)]"
            >
              {showMoreProjects ? 'Show fewer projects ↑' : 'Show more projects ↓'}
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link text-[var(--muted)] hover:text-[var(--ink)]"
            >
              See all projects on GitHub <span className="arrow-glyph">↗</span>
            </a>
          </div>
        </section>

        {/* ================================================================
         * 3. STACK (INFINITE HORIZONTAL MARQUEE)
         * ================================================================ */}
        <section id="stack" data-reveal="out" aria-labelledby="stack-title" className="mt-20">
          <h2 id="stack-title" className="m-0 mb-4 text-[13px] font-medium text-[var(--muted)]">
            Stack
          </h2>

          <div className="marquee-container relative overflow-hidden py-3">
            {/* Theme-matched left & right edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10"
              style={{
                background: 'linear-gradient(to right, var(--bg), transparent)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10"
              style={{
                background: 'linear-gradient(to left, var(--bg), transparent)',
              }}
            />

            <div className="marquee-track items-center gap-8">
              {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex shrink-0 items-center gap-2 text-[14px] text-[var(--ink)]"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] border border-[var(--border)] bg-[var(--surface)] font-mono text-[9px] font-medium tracking-tight text-[var(--muted)]">
                    {item.glyph}
                  </span>
                  <span className="whitespace-nowrap">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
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
            {/* Vertical hairline rail */}
            <div
              aria-hidden="true"
              className="absolute left-[4.5px] top-2 bottom-2 w-px bg-[var(--border)]"
            />

            <div className="space-y-7">
              {EDUCATION.map((edu) => (
                <div key={edu.school} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 top-1.5 h-[10px] w-[10px] rounded-full border ${
                      edu.current
                        ? 'border-[var(--accent)] bg-[var(--accent)]'
                        : 'border-[var(--muted)] bg-[var(--bg)]'
                    }`}
                  />

                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="text-[11px] font-medium tracking-[0.04em] text-[var(--muted)]">
                      {edu.level}
                    </span>
                    <span className="text-[12px] tabular-nums text-[var(--muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 m-0 text-[15px] font-medium text-[var(--ink)]">
                    {edu.school}
                  </p>
                  <p className="mt-0.5 m-0 text-[14px] text-[var(--muted)]">{edu.credential}</p>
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
          <p className="m-0 mb-4 text-[15px] leading-[1.65] text-[var(--muted)]">
            Outside backend code I write technical threads, explore AI workflows, and build in
            public.
          </p>

          <div className="border-t border-[var(--border)]">
            {BEYOND_CODE.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 border-b border-[var(--border)] py-3.5 text-[14px] sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="text-[var(--muted)]">{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="arrow-link text-[var(--ink)] hover:underline underline-offset-4 decoration-[var(--underline)]"
                  >
                    {item.value.replace(' ↗', '')}{' '}
                    <span className="arrow-glyph text-[var(--muted)]">↗</span>
                  </a>
                ) : (
                  <span className="text-[var(--ink)]">{item.value}</span>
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
            className="m-0 max-w-[440px] text-[22px] sm:text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--ink)]"
          >
            If you&apos;re building something meaningful, let&apos;s work together.
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="arrow-link inline-flex items-center gap-1 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-[13px] font-medium text-[var(--btn-ink)] hover:opacity-90"
            >
              Email me <span className="arrow-glyph">↗</span>
            </a>
            <a
              href={PROFILE.bookCallUrl}
              className="arrow-link inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-[13px] font-medium text-[var(--ink)] hover:border-[var(--ink)]"
            >
              Book a call <span className="arrow-glyph text-[var(--muted)]">↗</span>
            </a>
            <a
              href={PROFILE.resumeUrl}
              onClick={(e) => {
                if (PROFILE.resumeUrl === '#resume') {
                  e.preventDefault();
                  handleCopyEmail();
                }
              }}
              className="arrow-link px-1 text-[13px] text-[var(--ink)] underline decoration-[var(--underline)] underline-offset-4 hover:decoration-[var(--ink)]"
            >
              Resume <span className="arrow-glyph text-[var(--muted)]">↗</span>
            </a>
          </div>

          {/* Collapsible quick note drawer */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                setNoteOpen((prev) => !prev);
                setNoteSubmitted(false);
              }}
              className="text-[13px] text-[var(--muted)] underline decoration-[var(--underline)] underline-offset-4 hover:text-[var(--ink)]"
            >
              Not an email person? Leave a quick note {noteOpen ? '↑' : '↓'}
            </button>

            <div className="accordion-content" data-open={noteOpen ? 'true' : 'false'}>
              <div className="accordion-inner">
                <form
                  onSubmit={handleNoteSubmit}
                  className="mt-4 space-y-3 border-t border-b border-[var(--border)] py-4"
                >
                  {noteSubmitted ? (
                    <p className="m-0 text-[13px] text-[var(--ink)]">
                      Note captured locally. Thanks for reaching out — you can also email{' '}
                      <span className="underline">{PROFILE.email}</span> directly.
                    </p>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          placeholder="Name"
                          value={noteForm.name}
                          onChange={(e) => setNoteForm({ ...noteForm, name: e.target.value })}
                          className="w-full rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--subtle)] focus:border-[var(--ink)] focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Email or handle"
                          value={noteForm.contact}
                          onChange={(e) =>
                            setNoteForm({ ...noteForm, contact: e.target.value })
                          }
                          className="w-full rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--subtle)] focus:border-[var(--ink)] focus:outline-none"
                        />
                      </div>
                      <textarea
                        rows={3}
                        required
                        placeholder="Write a quick note..."
                        value={noteForm.message}
                        onChange={(e) => setNoteForm({ ...noteForm, message: e.target.value })}
                        className="w-full resize-none rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--subtle)] focus:border-[var(--ink)] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-full bg-[var(--btn-bg)] px-4 py-1.5 text-[12px] font-medium text-[var(--btn-ink)] hover:opacity-90"
                      >
                        Send note
                      </button>
                    </>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Hairline-divided contact links table */}
          <div className="mt-8 border-t border-[var(--border)]">
            {CONTACT_LINKS.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3.5 text-[14px]"
              >
                <span className="text-[var(--muted)]">{item.label}</span>
                {item.isCopyEmail ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="arrow-link text-[var(--ink)] hover:underline underline-offset-4 decoration-[var(--underline)]"
                  >
                    {item.value}{' '}
                    {copiedEmail ? (
                      <span className="ml-1 text-[12px] text-[var(--accent)]">Copied</span>
                    ) : (
                      <span className="arrow-glyph text-[var(--muted)]">↗</span>
                    )}
                  </button>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link text-[var(--ink)] hover:underline underline-offset-4 decoration-[var(--underline)]"
                  >
                    {item.value} <span className="arrow-glyph text-[var(--muted)]">↗</span>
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
          <span>{lagosTime}</span>
          <span>© 2026 Gem Akinbo</span>
        </footer>
      </main>
    </div>
  );
}