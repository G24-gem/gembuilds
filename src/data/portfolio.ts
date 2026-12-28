import type { CSSProperties } from 'react';

export type ThemeId = 'dark' | 'paper' | 'midnight';

export interface ThemeConfig {
  id: ThemeId;
  label: string;
  swatch: string;
  ring: string;
  isDark: boolean;
  vars: CSSProperties;
}

export interface NavLinkItem {
  label: string;
  href: string;
  external: boolean;
  icon: 'github' | 'linkedin' | 'x' | 'resume';
  isResume?: boolean;
}

export interface ProjectInsightMetric {
  label: string;
  sublabel?: string;
  value: string;
  delta?: string;
}

export interface ProjectInsights {
  summary: {
    visitorsValue: string;
    visitorsLabel: string;
    actionsValue: string;
    actionsLabel: string;
  };
  snapshotLabel: string;
  metrics: ProjectInsightMetric[];
}

export interface ProjectItem {
  index: string;
  name: string;
  status: string;
  href: string;
  description: string;
  stack: string;
  insights?: ProjectInsights;
  details: {
    problem: string;
    contribution: string;
    notes: string;
  };
}

export type StackLogoId =
  | 'javascript'
  | 'typescript'
  | 'nodejs'
  | 'express'
  | 'postgresql'
  | 'supabase'
  | 'react'
  | 'git'
  | 'sql';

export interface StackItem {
  id: StackLogoId;
  name: string;
}

export interface EducationItem {
  level: string;
  period: string;
  school: string;
  credential: string;
  current: boolean;
}

export interface BeyondCodeItem {
  label: string;
  value: string;
  href: string;
  external: boolean;
  icon: 'x' | 'audio';
}

export interface ContactLinkItem {
  label: string;
  value: string;
  href: string;
  icon: 'email' | 'github' | 'linkedin' | 'x' | 'whatsapp';
  isCopyEmail?: boolean;
  external?: boolean;
}

export const THEME_STORAGE_KEY = 'gem-portfolio-theme';
export const NOTES_STORAGE_KEY = 'gem-portfolio-notes';

export const THEMES: Record<ThemeId, ThemeConfig> = {
  dark: {
    id: 'dark',
    label: 'Dark',
    swatch: '#0E0E0E',
    ring: '#3E3E3A',
    isDark: true,
    vars: {
      '--bg': '#0E0E0E',
      '--surface': '#161615',
      '--surface-hover': '#1B1B19',
      '--ink': '#F0F0EE',
      '--muted': '#91918C',
      '--subtle': '#70706B',
      '--border': '#232320',
      '--border-soft': '#1B1B18',
      '--underline': '#3D3D38',
      '--accent': '#E06C50',
      '--accent-soft': 'rgba(224, 108, 80, 0.14)',
      '--btn-bg': '#F0F0EE',
      '--btn-ink': '#0E0E0E',
      '--selection-bg': '#F0F0EE',
      '--selection-ink': '#0E0E0E',
    } as CSSProperties,
  },
  paper: {
    id: 'paper',
    label: 'Paper',
    swatch: '#FAF9F6',
    ring: '#CBC6BC',
    isDark: false,
    vars: {
      '--bg': '#FAF9F6',
      '--surface': '#F2F0EA',
      '--surface-hover': '#ECE9E1',
      '--ink': '#141413',
      '--muted': '#605F5A',
      '--subtle': '#76746E',
      '--border': '#E4E1DA',
      '--border-soft': '#ECEAE3',
      '--underline': '#C8C3B9',
      '--accent': '#D14B31',
      '--accent-soft': 'rgba(209, 75, 49, 0.1)',
      '--btn-bg': '#141413',
      '--btn-ink': '#FAF9F6',
      '--selection-bg': '#141413',
      '--selection-ink': '#FAF9F6',
    } as CSSProperties,
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight',
    swatch: '#0D1117',
    ring: '#30363D',
    isDark: true,
    vars: {
      '--bg': '#0D1117',
      '--surface': '#161B22',
      '--surface-hover': '#1B222C',
      '--ink': '#E6EDF3',
      '--muted': '#8B949E',
      '--subtle': '#737C87',
      '--border': '#21262D',
      '--border-soft': '#1A1F26',
      '--underline': '#343C46',
      '--accent': '#3FB950',
      '--accent-soft': 'rgba(63, 185, 80, 0.14)',
      '--btn-bg': '#E6EDF3',
      '--btn-ink': '#0D1117',
      '--selection-bg': '#E6EDF3',
      '--selection-ink': '#0D1117',
    } as CSSProperties,
  },
};

export const PROFILE = {
  name: 'Gem Akinbo',
  greeting: "Hi, I'm Gem Akinbo.",
  subtitle: 'Backend Engineer · Nigeria',
  email: 'gemakinbo68@gmail.com',
  whatsapp: '+234 916 774 6480',
  whatsappUrl: 'https://wa.me/2349167746480',
  githubUrl: 'https://github.com/G24-gem',
  linkedinUrl: 'https://www.linkedin.com/in/gem-akinbo-0aa166359/',
  xHandle: '@Gem_Akinbo',
  xUrl: 'https://x.com/Gem_Akinbo',
  bookCallUrl: 'https://cal.com/gem-akinbo',
  resumeUrl: '/assets/aistudio/Gem_Akinbo_CV__2__88bd92ef.pdf',
  resumeFilename: 'Gem_Akinbo_CV.pdf',
  intro: {
    lead: 'I love building cool stuff, breaking things, and figuring out how they work.',
    body: "I'm a backend engineer who builds complete, working products, from scalable APIs and relational databases to the infrastructure behind them.",
    extraPrefix: "I'm also ",
    circledWord: 'systems-minded',
    extraSuffix:
      '. I care about first-principles engineering, writing about what I learn, and shipping useful software.',
  },
  navLinks: [
    { label: 'GitHub', href: 'https://github.com/G24-gem', external: true, icon: 'github' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/gem-akinbo-0aa166359/',
      external: true,
      icon: 'linkedin',
    },
    { label: 'X', href: 'https://x.com/Gem_Akinbo', external: true, icon: 'x' },
    {
      label: 'Resume',
      href: '/assets/aistudio/Gem_Akinbo_CV__2__88bd92ef.pdf',
      external: true,
      icon: 'resume',
      isResume: true,
    },
  ] as NavLinkItem[],
};

export const WORK: ProjectItem[] = [
  {
    index: '01',
    name: 'MapsByFUTA',
    status: 'Live',
    href: 'https://mapsbyfuta.xyz',
    description:
      'Campus navigation web app that helps FUTA students find buildings, offices, and lecture halls.',
    stack: 'React · Supabase · OpenStreetMap · Leaflet',
    insights: {
      summary: {
        visitorsValue: '1.2k+',
        visitorsLabel: 'monthly visitors',
        actionsValue: '25k+',
        actionsLabel: 'actions',
      },
      snapshotLabel: '30-DAY SNAPSHOT',
      metrics: [
        { label: 'Unique visitors', value: '1,212', delta: '+27%' },
        { label: 'Visits', value: '5,810', delta: '+244%' },
        { label: 'Page views', value: '9,586', delta: '+140%' },
        {
          label: 'In-app actions',
          sublabel: '(taps, searches, directions)',
          value: '25,996',
        },
        { label: 'Avg. session', value: '5 min' },
        { label: 'Device split', value: '91% mobile · 9% desktop' },
      ],
    },
    details: {
      problem:
        'Navigating a large university campus is difficult for new students and visitors searching for specific lecture halls, offices, and local spots.',
      contribution:
        'Architected the relational backend schema, Supabase integration, and campus waypoint data flow.',
      notes:
        'Covers ~600+ mapped campus waypoints across lecture halls, offices, and student spots.',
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
    status: 'Live',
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
      'Editable placeholder project, with functionality and technical details to be confirmed.',
    stack: 'TBD',
    details: {
      problem: 'Placeholder: Describe the problem Click-n-Send solves once finalized.',
      contribution: 'Placeholder: Add your specific role and engineering contributions.',
      notes: 'Placeholder: Add architecture details, live URL, or GitHub link when ready.',
    },
  },
];

export const MORE_WORK: ProjectItem[] = [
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

export const STACK_ITEMS: StackItem[] = [
  { id: 'javascript', name: 'JavaScript' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'nodejs', name: 'Node.js' },
  { id: 'express', name: 'Express' },
  { id: 'postgresql', name: 'PostgreSQL' },
  { id: 'supabase', name: 'Supabase' },
  { id: 'react', name: 'React' },
  { id: 'git', name: 'Git' },
  { id: 'sql', name: 'SQL' },
];

export const EDUCATION: EducationItem[] = [
  {
    level: 'Secondary · Junior & Senior',
    period: '2019 - 2025',
    school: 'Secondary School (Editable)',
    credential: 'WAEC / NECO',
    current: false,
  },
  {
    level: 'Tertiary',
    period: '2025 - 2030',
    school: 'Federal University of Technology, Akure',
    credential: 'Undergraduate · Computer Science (Editable)',
    current: true,
  },
];

export const BEYOND_CODE: BeyondCodeItem[] = [
  {
    label: 'Writing & build-in-public',
    value: '@Gem_Akinbo',
    href: 'https://x.com/Gem_Akinbo',
    external: true,
    icon: 'x',
  },
  {
    label: 'Audio & video pipelines',
    value: 'YouTube Audio Tightener (Python / FFmpeg)',
    href: '',
    external: false,
    icon: 'audio',
  },
];

export const CONTACT_LINKS: ContactLinkItem[] = [
  {
    label: 'Email',
    value: 'gemakinbo68@gmail.com',
    href: 'mailto:gemakinbo68@gmail.com',
    icon: 'email',
    isCopyEmail: true,
  },
  {
    label: 'WhatsApp',
    value: '+234 916 774 6480',
    href: 'https://wa.me/2349167746480',
    icon: 'whatsapp',
    external: true,
  },
  {
    label: 'GitHub',
    value: '@G24-gem',
    href: 'https://github.com/G24-gem',
    icon: 'github',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'gem-akinbo-0aa166359',
    href: 'https://www.linkedin.com/in/gem-akinbo-0aa166359/',
    icon: 'linkedin',
    external: true,
  },
  {
    label: 'X',
    value: '@Gem_Akinbo',
    href: 'https://x.com/Gem_Akinbo',
    icon: 'x',
    external: true,
  },
];
