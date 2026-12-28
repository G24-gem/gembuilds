import { THEMES, type ProjectItem, type ThemeConfig, type ThemeId } from '../data/portfolio';

export type TailFrameIndex = 0 | 1 | 2 | 3;

export interface DogFrameLines {
  row0: string;
  row1Prefix: string;
  eye: string;
  row1Body: string;
  tailBase: string;
  row2: string;
  row3: string;
}

export interface QuickNoteInput {
  name: string;
  contact: string;
  message: string;
}

export interface QuickNoteValidation {
  valid: boolean;
  error?: string;
  sanitized?: {
    name: string;
    contact: string;
    message: string;
    createdAt: string;
  };
}

/**
 * Formats the current time in Lagos, Nigeria (Africa/Lagos timezone).
 */
export function formatLagosTime(date: Date = new Date()): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-NG', {
      timeZone: 'Africa/Lagos',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
      .format(date)
      .replace(/\s+/g, '')
      .toLowerCase();
    return `${formatted} in Lagos, Nigeria`;
  } catch {
    return 'Lagos, Nigeria';
  }
}

/**
 * Safely resolves a theme configuration from an arbitrary stored string.
 */
export function getThemeById(id: string | null | undefined): ThemeConfig {
  if (id && Object.prototype.hasOwnProperty.call(THEMES, id)) {
    return THEMES[id as ThemeId];
  }
  return THEMES.dark;
}

/**
 * Returns the ordered tail wag frame (smooth pendulum: left -> center -> right -> center).
 */
export function getDogTailSequenceStep(step: number): 0 | 1 | 2 {
  const normalized = ((Math.floor(step) % 4) + 4) % 4;
  if (normalized === 0) return 0; // left (\)
  if (normalized === 2) return 2; // right (/)
  return 1; // center (|)
}

/**
 * Composes fixed-width ASCII art lines for the dog with independent blinking eye
 * and wagging tail frames so columns never jitter during animation.
 */
export function buildAsciiDogFrame(tailPos: 0 | 1 | 2, isBlinking: boolean): DogFrameLines {
  const tailTips = [
    '  __     \\  ',
    '  __      | ',
    '  __       /',
  ] as const;
  const tailBases = ['\\', '|', '/'] as const;
  const eyeChar = isBlinking ? '-' : '•';

  return {
    row0: tailTips[tailPos],
    row1Prefix: "o'",
    eye: eyeChar,
    row1Body: ')}_____',
    tailBase: tailBases[tailPos],
    row2: ' `_/      ) ',
    row3: ' (_(_/-(_/  ',
  };
}

/**
 * Returns either primary work or primary + secondary work.
 */
export function resolveVisibleProjects(
  primary: ProjectItem[],
  extra: ProjectItem[],
  showMore: boolean
): ProjectItem[] {
  return showMore ? [...primary, ...extra] : primary;
}

/**
 * Validates and trims a quick note form submission.
 */
export function validateQuickNote(
  input: QuickNoteInput,
  nowIso: string = new Date().toISOString()
): QuickNoteValidation {
  const message = input.message.trim();
  const name = input.name.trim();
  const contact = input.contact.trim();

  if (!message) {
    return {
      valid: false,
      error: 'Please write a short message before sending.',
    };
  }

  if (message.length < 3) {
    return {
      valid: false,
      error: 'Message must be at least 3 characters long.',
    };
  }

  return {
    valid: true,
    sanitized: {
      name: name || 'Anonymous',
      contact,
      message,
      createdAt: nowIso,
    },
  };
}
