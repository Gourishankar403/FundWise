/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  FUNDWISE DESIGN SYSTEM — "VIBRANT BLOOM"                 ║
 * ║  Fresh greens, crisp whites, ocean blues, warm accents     ║
 * ║  Light, attractive, alive — award-worthy bright palette    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

// ─── CORE PALETTE ─────────────────────────────────────────────
export const COLORS = {
  // Hero / Primary — Rich Emerald Green
  primary:       '#0D9B6A',
  primaryDark:   '#087A53',
  primaryLight:  '#34D399',
  primarySoft:   '#D1FAE5',
  primaryMuted:  '#ECFDF5',

  // Secondary — Ocean Blue
  secondary:     '#3B82F6',
  secondaryDark: '#2563EB',
  secondaryLight:'#60A5FA',
  secondarySoft: '#DBEAFE',
  secondaryMuted:'#EFF6FF',

  // Warm Accent — Sunrise Orange
  accent:        '#F97316',
  accentDark:    '#EA580C',
  accentLight:   '#FB923C',
  accentSoft:    '#FFF7ED',

  // Coral — For alerts and energy
  coral:         '#FF6B6B',
  coralDark:     '#EF4444',
  coralSoft:     '#FEF2F2',

  // Gold — Rewards, XP, special badges
  gold:          '#F59E0B',
  goldDark:      '#D97706',
  goldLight:     '#FCD34D',
  goldSoft:      '#FFFBEB',

  // Teal — Fresh variation
  teal:          '#14B8A6',
  tealDark:      '#0D9488',
  tealLight:     '#5EEAD4',
  tealSoft:      '#F0FDFA',

  // Purple — Fun variation
  purple:        '#8B5CF6',
  purpleDark:    '#7C3AED',
  purpleLight:   '#A78BFA',
  purpleSoft:    '#F5F3FF',

  // Pink — playful
  pink:          '#EC4899',
  pinkSoft:      '#FDF2F8',

  // ─── Backgrounds (bright & airy) ────────────────────────
  bgPrimary:     '#FFFFFF',
  bgSecondary:   '#F8FBF9',
  bgScreen:      '#F0F7F4',
  bgMint:        '#ECFDF5',
  bgBlue:        '#EFF6FF',
  bgWarm:        '#FFFBEB',

  // ─── Card Surfaces ─────────────────────────────────────
  cardWhite:     '#FFFFFF',
  cardMint:      '#F0FDF4',
  cardBlue:      '#F0F9FF',
  cardWarm:      '#FFFBEB',
  cardPurple:    '#FAF5FF',

  // ─── Text ──────────────────────────────────────────────
  textPrimary:   '#0F172A',
  textSecondary: '#475569',
  textMuted:     '#94A3B8',
  textWhite:     '#FFFFFF',
  textGreen:     '#065F46',

  // ─── Borders ──────────────────────────────────────────
  border:        '#E2E8F0',
  borderLight:   '#F1F5F9',
  borderGreen:   '#A7F3D0',
  borderBlue:    '#BFDBFE',

  // ─── Status ───────────────────────────────────────────
  success:       '#10B981',
  error:         '#EF4444',
  warning:       '#F59E0B',
  info:          '#3B82F6',

  // ─── Glassmorphism ────────────────────────────────────
  glass:         'rgba(255, 255, 255, 0.75)',
  glassBorder:   'rgba(255, 255, 255, 0.5)',
  glassBlur:     'rgba(255, 255, 255, 0.85)',
  glassDark:     'rgba(15, 23, 42, 0.65)',
  glassDarkBorder: 'rgba(255, 255, 255, 0.15)',

  white:         '#FFFFFF',
  black:         '#000000',
  transparent:   'transparent',
} as const;

// ─── GRADIENT PRESETS ──────────────────────────────────────────
export const GRADIENTS = {
  // Hero gradient — lush green
  hero:          ['#0D9B6A', '#10B981', '#34D399'] as const,
  // Header — green to blue
  header:        ['#0D9B6A', '#14B8A6'] as const,
  // Fresh mint
  mint:          ['#10B981', '#34D399'] as const,
  // Ocean blue
  ocean:         ['#3B82F6', '#60A5FA'] as const,
  // Sunrise warm
  sunrise:       ['#F97316', '#FB923C'] as const,
  // Gold / achievement
  gold:          ['#F59E0B', '#FCD34D'] as const,
  // Coral energy
  coral:         ['#FF6B6B', '#FB923C'] as const,
  // Purple fun
  purple:        ['#8B5CF6', '#A78BFA'] as const,
  // Teal fresh
  teal:          ['#14B8A6', '#5EEAD4'] as const,
  // Sky
  sky:           ['#38BDF8', '#7DD3FC'] as const,
  // Pink playful
  pink:          ['#EC4899', '#F472B6'] as const,
  // XP progress — green to blue
  progress:      ['#0D9B6A', '#3B82F6'] as const,
  // Welcome slides
  slide1:        ['#0D9B6A', '#10B981', '#34D399'] as const,
  slide2:        ['#3B82F6', '#60A5FA', '#38BDF8'] as const,
  slide3:        ['#F97316', '#FB923C', '#FCD34D'] as const,
  // Glass navbar
  navGlass:      ['rgba(255,255,255,0.92)', 'rgba(255,255,255,0.85)'] as const,
} as const;

// ─── TYPOGRAPHY SCALE ──────────────────────────────────────────
export const FONTS = {
  displayBold: {
    fontWeight: '900' as const,
    letterSpacing: 0,      // was -1.5 — letters were overlapping
  },
  displaySemiBold: {
    fontWeight: '800' as const,
    letterSpacing: 0,      // was -1
  },
  headingBold: {
    fontWeight: '800' as const,
    letterSpacing: 0,      // was -0.8
  },
  headingSemiBold: {
    fontWeight: '700' as const,
    letterSpacing: 0,      // was -0.5
  },
  bodyBold: {
    fontWeight: '700' as const,
    letterSpacing: 0.1,    // was -0.2 — slight open air for readability
  },
  bodyMedium: {
    fontWeight: '600' as const,
    letterSpacing: 0.1,    // was 0 — a touch more breathing room
  },
  bodyRegular: {
    fontWeight: '400' as const,
    letterSpacing: 0.2,    // comfortable reading spacing
  },
  caption: {
    fontWeight: '600' as const,
    letterSpacing: 0.8,    // uppercase caps need wider tracking — kept generous
    textTransform: 'uppercase' as const,
  },
};

export const FONT_SIZES = {
  heroDisplay: 48,
  display:     38,
  h1:          32,
  h2:          26,
  h3:          22,
  h4:          18,
  body:        16,
  bodySmall:   14,
  caption:     12,
  micro:       10,
} as const;

// ─── SPACING ───────────────────────────────────────────────────
export const SPACING = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  xxl:  24,
  xxxl: 32,
  huge: 40,
  mega: 56,
} as const;

// ─── RADIUS ────────────────────────────────────────────────────
export const RADIUS = {
  sm:    8,
  md:    14,
  lg:    20,
  xl:    28,
  xxl:   36,
  pill:  999,
  round: 9999,
} as const;

// ─── SHADOWS ───────────────────────────────────────────────────
export const SHADOWS = {
  sm: {
    shadowColor: '#0D9B6A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  md: {
    shadowColor: '#0D9B6A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  lg: {
    shadowColor: '#0D9B6A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 10,
  },
  blue: {
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  warm: {
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  cardLifted: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
  glass: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 12,
  },
  greenGlow: {
    shadowColor: '#0D9B6A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },
} as const;

// ─── ANIMATION DURATIONS ───────────────────────────────────────
export const TIMING = {
  fast:     200,
  normal:   400,
  slow:     700,
  reveal:   1000,
  stagger:  80,
} as const;
