import { DateRecognitionResult, TimeRecognitionResult, RecognitionResult } from '@/types';

// Month names for parsing
const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december'
];

const MONTHS_SHORT = [
  'jan', 'feb', 'mar', 'apr', 'may', 'jun',
  'jul', 'aug', 'sep', 'oct', 'nov', 'dec'
];

const WEEKDAYS = [
  'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'
];

const WEEKDAYS_SHORT = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

// Date patterns (ordered by specificity)
const DATE_PATTERNS = [
  // ISO format: 2025-03-20
  {
    pattern: /\b(\d{4})-(\d{1,2})-(\d{1,2})\b/gi,
    parser: (match: RegExpMatchArray) => ({
      year: parseInt(match[1]),
      month: parseInt(match[2]) - 1,
      day: parseInt(match[3]),
      format: 'ISO'
    }),
    confidence: 95
  },
  // Full date with year: March 20, 2025 or Mar 20, 2025
  {
    pattern: new RegExp(`\\b(${MONTHS.join('|')}|${MONTHS_SHORT.join('|')})\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s*(\\d{4})\\b`, 'gi'),
    parser: (match: RegExpMatchArray) => {
      const monthStr = match[1].toLowerCase();
      const month = MONTHS.indexOf(monthStr) !== -1
        ? MONTHS.indexOf(monthStr)
        : MONTHS_SHORT.indexOf(monthStr);
      return {
        year: parseInt(match[3]),
        month,
        day: parseInt(match[2]),
        format: 'text-full'
      };
    },
    confidence: 95
  },
  // Month and day: March 20, Mar 20, March 20th
  {
    pattern: new RegExp(`\\b(${MONTHS.join('|')}|${MONTHS_SHORT.join('|')})\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b`, 'gi'),
    parser: (match: RegExpMatchArray) => {
      const monthStr = match[1].toLowerCase();
      const month = MONTHS.indexOf(monthStr) !== -1
        ? MONTHS.indexOf(monthStr)
        : MONTHS_SHORT.indexOf(monthStr);
      const now = new Date();
      let year = now.getFullYear();
      const targetDate = new Date(year, month, parseInt(match[2]));
      // If the date is in the past, assume next year
      if (targetDate < now) {
        year++;
      }
      return {
        year,
        month,
        day: parseInt(match[2]),
        format: 'text'
      };
    },
    confidence: 90
  },
  // Day and month: 20 March, 20th of March
  {
    pattern: new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?(${MONTHS.join('|')}|${MONTHS_SHORT.join('|')})\\b`, 'gi'),
    parser: (match: RegExpMatchArray) => {
      const monthStr = match[2].toLowerCase();
      const month = MONTHS.indexOf(monthStr) !== -1
        ? MONTHS.indexOf(monthStr)
        : MONTHS_SHORT.indexOf(monthStr);
      const now = new Date();
      let year = now.getFullYear();
      const targetDate = new Date(year, month, parseInt(match[1]));
      if (targetDate < now) {
        year++;
      }
      return {
        year,
        month,
        day: parseInt(match[1]),
        format: 'text-reversed'
      };
    },
    confidence: 90
  },
  // US format with year: 3/20/2025, 03/20/2025
  {
    pattern: /\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/gi,
    parser: (match: RegExpMatchArray) => ({
      year: parseInt(match[3]),
      month: parseInt(match[1]) - 1,
      day: parseInt(match[2]),
      format: 'US-full'
    }),
    confidence: 90
  },
  // US format with 2-digit year: 3/20/25
  {
    pattern: /\b(\d{1,2})\/(\d{1,2})\/(\d{2})\b/gi,
    parser: (match: RegExpMatchArray) => {
      let year = parseInt(match[3]);
      year += year > 50 ? 1900 : 2000;
      return {
        year,
        month: parseInt(match[1]) - 1,
        day: parseInt(match[2]),
        format: 'US-short'
      };
    },
    confidence: 85
  },
  // Short US format: 3/20, 03/20
  {
    pattern: /\b(\d{1,2})\/(\d{1,2})\b/gi,
    parser: (match: RegExpMatchArray) => {
      const now = new Date();
      let year = now.getFullYear();
      const month = parseInt(match[1]) - 1;
      const day = parseInt(match[2]);
      const targetDate = new Date(year, month, day);
      if (targetDate < now) {
        year++;
      }
      return {
        year,
        month,
        day,
        format: 'US-short'
      };
    },
    confidence: 80
  },
  // Dash format: 3-20, 03-20
  {
    pattern: /\b(\d{1,2})-(\d{1,2})\b(?!-\d)/gi,
    parser: (match: RegExpMatchArray) => {
      const now = new Date();
      let year = now.getFullYear();
      const month = parseInt(match[1]) - 1;
      const day = parseInt(match[2]);
      const targetDate = new Date(year, month, day);
      if (targetDate < now) {
        year++;
      }
      return {
        year,
        month,
        day,
        format: 'dash'
      };
    },
    confidence: 75
  }
];

// Relative date patterns
const RELATIVE_DATE_PATTERNS = [
  {
    pattern: /\btoday\b/gi,
    resolver: () => new Date(),
    confidence: 99
  },
  {
    pattern: /\btomorrow\b/gi,
    resolver: () => {
      const date = new Date();
      date.setDate(date.getDate() + 1);
      return date;
    },
    confidence: 99
  },
  {
    pattern: /\byesterday\b/gi,
    resolver: () => {
      const date = new Date();
      date.setDate(date.getDate() - 1);
      return date;
    },
    confidence: 99
  },
  {
    pattern: /\bnext\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi,
    resolver: (match: RegExpMatchArray) => {
      const dayName = match[1].toLowerCase();
      const targetDay = WEEKDAYS.indexOf(dayName);
      const date = new Date();
      const currentDay = date.getDay();
      let daysToAdd = targetDay - currentDay;
      if (daysToAdd <= 0) daysToAdd += 7;
      date.setDate(date.getDate() + daysToAdd);
      return date;
    },
    confidence: 95
  },
  {
    pattern: /\bthis\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi,
    resolver: (match: RegExpMatchArray) => {
      const dayName = match[1].toLowerCase();
      const targetDay = WEEKDAYS.indexOf(dayName);
      const date = new Date();
      const currentDay = date.getDay();
      let daysToAdd = targetDay - currentDay;
      if (daysToAdd < 0) daysToAdd += 7;
      date.setDate(date.getDate() + daysToAdd);
      return date;
    },
    confidence: 90
  },
  {
    pattern: /\bin\s+(\d+)\s+days?\b/gi,
    resolver: (match: RegExpMatchArray) => {
      const date = new Date();
      date.setDate(date.getDate() + parseInt(match[1]));
      return date;
    },
    confidence: 95
  },
  {
    pattern: /\bin\s+(\d+)\s+weeks?\b/gi,
    resolver: (match: RegExpMatchArray) => {
      const date = new Date();
      date.setDate(date.getDate() + parseInt(match[1]) * 7);
      return date;
    },
    confidence: 95
  },
  {
    pattern: /\bnext\s+week\b/gi,
    resolver: () => {
      const date = new Date();
      date.setDate(date.getDate() + 7);
      return date;
    },
    confidence: 90
  },
  {
    pattern: /\bnext\s+month\b/gi,
    resolver: () => {
      const date = new Date();
      date.setMonth(date.getMonth() + 1);
      return date;
    },
    confidence: 90
  },
  {
    pattern: /\bend\s+of\s+week\b/gi,
    resolver: () => {
      const date = new Date();
      const daysUntilSunday = 7 - date.getDay();
      date.setDate(date.getDate() + daysUntilSunday);
      return date;
    },
    confidence: 85
  },
  {
    pattern: /\bend\s+of\s+month\b/gi,
    resolver: () => {
      const date = new Date();
      date.setMonth(date.getMonth() + 1, 0);
      return date;
    },
    confidence: 85
  }
];

// Time patterns
const TIME_PATTERNS = [
  // 24-hour format: 14:00, 14:30
  {
    pattern: /\b([01]?\d|2[0-3]):([0-5]\d)\b(?!\s*[ap]m)/gi,
    parser: (match: RegExpMatchArray) => ({
      hours: parseInt(match[1]),
      minutes: parseInt(match[2]),
      is24Hour: true
    }),
    confidence: 95
  },
  // 12-hour with minutes: 2:30pm, 2:30 PM
  {
    pattern: /\b(1[0-2]|0?[1-9]):([0-5]\d)\s*([ap])\.?m\.?\b/gi,
    parser: (match: RegExpMatchArray) => {
      let hours = parseInt(match[1]);
      const isPM = match[3].toLowerCase() === 'p';
      if (isPM && hours !== 12) hours += 12;
      if (!isPM && hours === 12) hours = 0;
      return {
        hours,
        minutes: parseInt(match[2]),
        is24Hour: false
      };
    },
    confidence: 95
  },
  // 12-hour without minutes: 2pm, 2 PM, 2p
  {
    pattern: /\b(1[0-2]|0?[1-9])\s*([ap])\.?m?\.?\b/gi,
    parser: (match: RegExpMatchArray) => {
      let hours = parseInt(match[1]);
      const isPM = match[2].toLowerCase() === 'p';
      if (isPM && hours !== 12) hours += 12;
      if (!isPM && hours === 12) hours = 0;
      return {
        hours,
        minutes: 0,
        is24Hour: false
      };
    },
    confidence: 90
  },
  // O'clock format: 2 o'clock
  {
    pattern: /\b(1[0-2]|0?[1-9])\s*o['']?clock\b/gi,
    parser: (match: RegExpMatchArray) => ({
      hours: parseInt(match[1]),
      minutes: 0,
      is24Hour: false
    }),
    confidence: 85
  }
];

// Contextual time patterns
const CONTEXTUAL_TIME_PATTERNS = [
  {
    pattern: /\bmorning\b/gi,
    time: { hours: 9, minutes: 0 },
    confidence: 70
  },
  {
    pattern: /\bafternoon\b/gi,
    time: { hours: 14, minutes: 0 },
    confidence: 70
  },
  {
    pattern: /\bevening\b/gi,
    time: { hours: 18, minutes: 0 },
    confidence: 70
  },
  {
    pattern: /\bnoon\b/gi,
    time: { hours: 12, minutes: 0 },
    confidence: 90
  },
  {
    pattern: /\bmidnight\b/gi,
    time: { hours: 0, minutes: 0 },
    confidence: 90
  }
];

/**
 * Recognize dates in text
 */
export function recognizeDates(text: string): DateRecognitionResult[] {
  const results: DateRecognitionResult[] = [];
  const processedRanges: Array<{ start: number; end: number }> = [];

  // Check relative dates first
  for (const { pattern, resolver, confidence } of RELATIVE_DATE_PATTERNS) {
    const regex = new RegExp(pattern.source, pattern.flags);
    let match;
    while ((match = regex.exec(text)) !== null) {
      const start = match.index;
      const end = start + match[0].length;

      // Skip if this range overlaps with already processed
      if (processedRanges.some(r =>
        (start >= r.start && start < r.end) ||
        (end > r.start && end <= r.end)
      )) continue;

      const date = resolver(match);
      results.push({
        originalText: match[0],
        recognizedDate: date,
        confidence,
        dateFormat: 'relative',
        isRelative: true,
        startIndex: start,
        endIndex: end
      });
      processedRanges.push({ start, end });
    }
  }

  // Check absolute date patterns
  for (const { pattern, parser, confidence } of DATE_PATTERNS) {
    const regex = new RegExp(pattern.source, pattern.flags);
    let match;
    while ((match = regex.exec(text)) !== null) {
      const start = match.index;
      const end = start + match[0].length;

      // Skip if this range overlaps with already processed
      if (processedRanges.some(r =>
        (start >= r.start && start < r.end) ||
        (end > r.start && end <= r.end)
      )) continue;

      const parsed = parser(match);
      if (parsed.month < 0 || parsed.month > 11 || parsed.day < 1 || parsed.day > 31) {
        continue; // Invalid date
      }

      const date = new Date(parsed.year, parsed.month, parsed.day);

      // Validate date is real (e.g., Feb 30 would fail)
      if (date.getMonth() !== parsed.month) {
        continue;
      }

      results.push({
        originalText: match[0],
        recognizedDate: date,
        confidence,
        dateFormat: parsed.format,
        isRelative: false,
        startIndex: start,
        endIndex: end
      });
      processedRanges.push({ start, end });
    }
  }

  // Sort by position in text
  return results.sort((a, b) => a.startIndex - b.startIndex);
}

/**
 * Recognize times in text
 */
export function recognizeTimes(text: string): TimeRecognitionResult[] {
  const results: TimeRecognitionResult[] = [];
  const processedRanges: Array<{ start: number; end: number }> = [];

  // Check explicit time patterns
  for (const { pattern, parser, confidence } of TIME_PATTERNS) {
    const regex = new RegExp(pattern.source, pattern.flags);
    let match;
    while ((match = regex.exec(text)) !== null) {
      const start = match.index;
      const end = start + match[0].length;

      if (processedRanges.some(r =>
        (start >= r.start && start < r.end) ||
        (end > r.start && end <= r.end)
      )) continue;

      const parsed = parser(match);
      const timeStr = `${String(parsed.hours).padStart(2, '0')}:${String(parsed.minutes).padStart(2, '0')}`;

      results.push({
        originalText: match[0],
        recognizedTime: timeStr,
        confidence,
        is24Hour: parsed.is24Hour,
        isContextual: false,
        startIndex: start,
        endIndex: end
      });
      processedRanges.push({ start, end });
    }
  }

  // Check contextual time patterns
  for (const { pattern, time, confidence } of CONTEXTUAL_TIME_PATTERNS) {
    const regex = new RegExp(pattern.source, pattern.flags);
    let match;
    while ((match = regex.exec(text)) !== null) {
      const start = match.index;
      const end = start + match[0].length;

      if (processedRanges.some(r =>
        (start >= r.start && start < r.end) ||
        (end > r.start && end <= r.end)
      )) continue;

      const timeStr = `${String(time.hours).padStart(2, '0')}:${String(time.minutes).padStart(2, '0')}`;

      results.push({
        originalText: match[0],
        recognizedTime: timeStr,
        confidence,
        is24Hour: false,
        isContextual: true,
        startIndex: start,
        endIndex: end
      });
      processedRanges.push({ start, end });
    }
  }

  return results.sort((a, b) => a.startIndex - b.startIndex);
}

/**
 * Main recognition function - combines date and time recognition
 */
export function recognizeDateTime(text: string): RecognitionResult {
  const dates = recognizeDates(text);
  const times = recognizeTimes(text);

  // Build cleaned content by removing recognized dates and times
  let cleanedContent = text;
  const allMatches = [
    ...dates.map(d => ({ start: d.startIndex, end: d.endIndex, text: d.originalText })),
    ...times.map(t => ({ start: t.startIndex, end: t.endIndex, text: t.originalText }))
  ].sort((a, b) => b.start - a.start); // Sort reverse to preserve indices

  for (const match of allMatches) {
    cleanedContent = cleanedContent.slice(0, match.start) + cleanedContent.slice(match.end);
  }

  // Clean up extra whitespace and separators
  cleanedContent = cleanedContent
    .replace(/^\s*[-–—:,]\s*/g, '') // Leading separators
    .replace(/\s*[-–—:,]\s*$/g, '') // Trailing separators
    .replace(/\s*[-–—]\s*[-–—]\s*/g, ' ') // Double separators
    .replace(/\s+/g, ' ') // Multiple spaces
    .trim();

  return {
    text,
    dates,
    times,
    cleanedContent
  };
}

/**
 * Format a time string for display
 */
export function formatTime(time: string, use24Hour: boolean = false): string {
  const [hours, minutes] = time.split(':').map(Number);

  if (use24Hour) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }

  const isPM = hours >= 12;
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  const suffix = isPM ? 'PM' : 'AM';

  if (minutes === 0) {
    return `${displayHours}${suffix}`;
  }
  return `${displayHours}:${String(minutes).padStart(2, '0')}${suffix}`;
}

/**
 * Format a date for display
 */
export function formatDate(date: Date, format: 'short' | 'medium' | 'long' = 'medium'): string {
  const formatOptions: Record<string, Intl.DateTimeFormatOptions> = {
    short: { month: 'numeric', day: 'numeric' },
    medium: { month: 'short', day: 'numeric' },
    long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }
  };

  return date.toLocaleDateString('en-US', formatOptions[format]);
}

/**
 * Check if a date is today
 */
export function isToday(date: Date): boolean {
  const today = new Date();
  return date.toDateString() === today.toDateString();
}

/**
 * Check if a date is tomorrow
 */
export function isTomorrow(date: Date): boolean {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return date.toDateString() === tomorrow.toDateString();
}

/**
 * Get a friendly date description
 */
export function getFriendlyDate(date: Date): string {
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';

  const now = new Date();
  const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays > 0 && diffDays <= 7) {
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  }

  return formatDate(date, 'medium');
}
