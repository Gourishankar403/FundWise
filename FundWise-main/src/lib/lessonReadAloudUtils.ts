/**
 * Flatten lesson content sections into a single string and an array of words
 * for read-aloud with word-level highlighting.
 * Works with both Supabase lesson content (sections) and level intro_slides.
 */

export type LessonSection = {
  type?: string;
  heading?: string;
  content?: string;
  items?: string[];
};

/** Intro slide shape from Supabase level intro_slides */
export type IntroSlideLike = {
  title?: string;
  subtitle?: string;
  content?: string;
  bullets?: string[];
  highlights?: string[];
  two_columns?: {
    left_title: string;
    left_items: string[];
    right_title: string;
    right_items: string[];
  };
  three_cards?: Array<{ emoji: string; title: string; desc: string }>;
};

/**
 * Convert level intro_slides (from Supabase) into LessonSection[] for read-aloud.
 */
export function introSlidesToSections(slides: IntroSlideLike[]): LessonSection[] {
  const sections: LessonSection[] = [];
  for (const slide of slides) {
    if (slide.title) {
      sections.push({ type: 'text', heading: slide.title, content: slide.subtitle || '' });
    }
    if (slide.content) {
      sections.push({ type: 'text', content: slide.content });
    }
    if (slide.bullets && slide.bullets.length > 0) {
      sections.push({ type: 'bullet_points', heading: slide.title || 'Key points', items: slide.bullets });
    }
    if (slide.highlights && slide.highlights.length > 0) {
      sections.push({ type: 'bullet_points', items: slide.highlights });
    }
    if (slide.two_columns) {
      const left = slide.two_columns.left_items?.join('. ') || '';
      const right = slide.two_columns.right_items?.join('. ') || '';
      if (left) sections.push({ type: 'text', heading: slide.two_columns.left_title, content: left });
      if (right) sections.push({ type: 'text', heading: slide.two_columns.right_title, content: right });
    }
    if (slide.three_cards && slide.three_cards.length > 0) {
      for (const card of slide.three_cards) {
        sections.push({ type: 'text', content: `${card.title}. ${card.desc}` });
      }
    }
  }
  return sections;
}

/**
 * Get plain text from a lesson section (for TTS and display).
 */
function sectionToText(section: LessonSection): string {
  const parts: string[] = [];
  if (section.heading) {
    parts.push(section.heading.trim());
  }
  if (section.content) {
    parts.push(section.content.trim());
  }
  if (section.items && section.items.length > 0) {
    section.items.forEach((item) => parts.push(item.trim()));
  }
  return parts.filter(Boolean).join(' ');
}

/**
 * Flatten all sections into one string, with natural breaks (periods) preserved
 * so TTS pauses naturally.
 */
export function flattenLessonToText(sections: LessonSection[]): string {
  const paragraphs: string[] = [];
  for (const section of sections) {
    const text = sectionToText(section);
    if (text) {
      paragraphs.push(text);
    }
  }
  return paragraphs.join('. ').replace(/\s+/g, ' ').trim();
}

/**
 * Split text into words, preserving spaces so we can highlight word-by-word.
 * Returns array of { word, hasSpaceAfter } for rendering.
 */
export type WordToken = { word: string; hasSpaceAfter: boolean };

export function textToWords(text: string): WordToken[] {
  if (!text || !text.trim()) return [];
  const tokens: WordToken[] = [];
  const parts = text.split(/(\s+)/);
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (/\S/.test(part)) {
      tokens.push({ word: part, hasSpaceAfter: i < parts.length - 1 && /\s/.test(parts[i + 1]) });
    }
  }
  return tokens;
}

/**
 * Average words per minute for TTS at rate 1.0 (device-dependent but ~140–160).
 * Used to estimate time per word for highlighting sync.
 */
export const DEFAULT_WPM = 150;

/**
 * Estimated duration in ms for speaking `wordCount` words at given rate.
 */
export function estimateDurationMs(wordCount: number, rate: number = 1): number {
  if (wordCount <= 0) return 0;
  const minutes = wordCount / DEFAULT_WPM;
  return Math.ceil(minutes * 60 * 1000 / rate);
}

/**
 * Estimated interval in ms between words for smooth highlighting.
 */
export function estimateIntervalMs(wordCount: number, rate: number = 1): number {
  if (wordCount <= 0) return 400;
  const totalMs = estimateDurationMs(wordCount, rate);
  return Math.max(80, Math.floor(totalMs / wordCount));
}
