import React from 'react';
import {
  Apple,
  Ban,
  Bike,
  Book,
  BookOpen,
  Briefcase,
  CandyOff,
  CigaretteOff,
  CircleDot,
  Code,
  Coffee,
  CupSoda,
  Droplet,
  Dumbbell,
  Footprints,
  Gamepad2,
  HeartPulse,
  Languages,
  Moon,
  Music,
  PenLine,
  PiggyBank,
  Pill,
  Pizza,
  Sparkles,
  Sunrise,
  Target,
  Utensils,
  Wallet,
  Waves,
  WineOff,
} from 'lucide-react';
import type { Habit } from './utils';

export type HabitIconMode = 'auto' | 'manual';

export type HabitIconId =
  | 'dumbbell'
  | 'cardio'
  | 'running'
  | 'walking'
  | 'cycling'
  | 'swimming'
  | 'yoga'
  | 'water'
  | 'apple'
  | 'meal'
  | 'pizza'
  | 'drink'
  | 'coffee'
  | 'sleep'
  | 'wake-up'
  | 'vitamins'
  | 'no-phone'
  | 'no-smoking'
  | 'no-sugar'
  | 'no-alcohol'
  | 'no-gaming'
  | 'detox'
  | 'book'
  | 'study'
  | 'languages'
  | 'writing'
  | 'coding'
  | 'focus'
  | 'music'
  | 'wallet'
  | 'savings'
  | 'work'
  | 'general';

export interface HabitIconDefinition {
  id: HabitIconId;
  label: string;
  category: 'FITNESS & EXERCISE' | 'HEALTH & NUTRITION' | 'AVOID & DETOX' | 'LEARNING & FOCUS' | 'FINANCE & LIFE';
}

export const HABIT_ICON_CATEGORIES: HabitIconDefinition['category'][] = [
  'FITNESS & EXERCISE',
  'HEALTH & NUTRITION',
  'AVOID & DETOX',
  'LEARNING & FOCUS',
  'FINANCE & LIFE',
];

export const HABIT_ICONS: HabitIconDefinition[] = [
  // FITNESS & EXERCISE
  { id: 'dumbbell', label: 'Gym / Strength', category: 'FITNESS & EXERCISE' },
  { id: 'cardio', label: 'Cardio / Heart', category: 'FITNESS & EXERCISE' },
  { id: 'running', label: 'Running / Jogging', category: 'FITNESS & EXERCISE' },
  { id: 'walking', label: 'Walking / Steps', category: 'FITNESS & EXERCISE' },
  { id: 'cycling', label: 'Cycling / Bike', category: 'FITNESS & EXERCISE' },
  { id: 'swimming', label: 'Swimming', category: 'FITNESS & EXERCISE' },
  { id: 'yoga', label: 'Meditation / Mobility', category: 'FITNESS & EXERCISE' },

  // HEALTH & NUTRITION
  { id: 'water', label: 'Drink Water', category: 'HEALTH & NUTRITION' },
  { id: 'apple', label: 'Healthy Food', category: 'HEALTH & NUTRITION' },
  { id: 'meal', label: 'Clean Meals', category: 'HEALTH & NUTRITION' },
  { id: 'pizza', label: 'Diet / Cheat Control', category: 'HEALTH & NUTRITION' },
  { id: 'drink', label: 'Beverage', category: 'HEALTH & NUTRITION' },
  { id: 'coffee', label: 'Coffee / Caffeine', category: 'HEALTH & NUTRITION' },
  { id: 'sleep', label: 'Sleep Early', category: 'HEALTH & NUTRITION' },
  { id: 'wake-up', label: 'Wake Up Early', category: 'HEALTH & NUTRITION' },
  { id: 'vitamins', label: 'Vitamins / Supplements', category: 'HEALTH & NUTRITION' },

  // AVOID & DETOX
  { id: 'no-phone', label: 'No Social Media / Scrolling', category: 'AVOID & DETOX' },
  { id: 'no-smoking', label: 'No Smoking', category: 'AVOID & DETOX' },
  { id: 'no-sugar', label: 'No Sugar / Sweets', category: 'AVOID & DETOX' },
  { id: 'no-alcohol', label: 'No Alcohol', category: 'AVOID & DETOX' },
  { id: 'no-gaming', label: 'Limit Gaming', category: 'AVOID & DETOX' },
  { id: 'detox', label: 'Avoid Bad Habit / Detox', category: 'AVOID & DETOX' },

  // LEARNING & FOCUS
  { id: 'book', label: 'Reading', category: 'LEARNING & FOCUS' },
  { id: 'study', label: 'Studying', category: 'LEARNING & FOCUS' },
  { id: 'languages', label: 'Language Learning', category: 'LEARNING & FOCUS' },
  { id: 'writing', label: 'Writing / Journaling', category: 'LEARNING & FOCUS' },
  { id: 'coding', label: 'Coding / Practice', category: 'LEARNING & FOCUS' },
  { id: 'focus', label: 'Deep Focus', category: 'LEARNING & FOCUS' },
  { id: 'music', label: 'Music Practice', category: 'LEARNING & FOCUS' },

  // FINANCE & LIFE
  { id: 'wallet', label: 'Save Money / Budget', category: 'FINANCE & LIFE' },
  { id: 'savings', label: 'Savings Goal', category: 'FINANCE & LIFE' },
  { id: 'work', label: 'Work / Productivity', category: 'FINANCE & LIFE' },
  { id: 'general', label: 'General Habit', category: 'FINANCE & LIFE' },
];

const VALID_ICON_IDS = new Set<string>(HABIT_ICONS.map((item) => item.id));

export const isValidHabitIconId = (id: unknown): id is HabitIconId =>
  typeof id === 'string' && VALID_ICON_IDS.has(id);

export const getHabitIconMeta = (id: HabitIconId): HabitIconDefinition =>
  HABIT_ICONS.find((item) => item.id === id) ?? HABIT_ICONS[HABIT_ICONS.length - 1];

// Crisp custom SVG icons matching Lucide stroke weight (1.85) for icons missing from lucide-react v0.468
const RunningSvg: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="15" cy="4.5" r="2" />
    <path d="M9.5 11.5 12 9l3.5 1.5L18 9" />
    <path d="M12 9l-2 5 4 2.5-1.5 4.5" />
    <path d="M10 14l-3.5 3.5-2.5-.5" />
    <path d="M7.5 10.5 10 9" />
  </svg>
);

const SwimmingSvg: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="17" cy="7.5" r="2" />
    <path d="M5 13l4-3.5 4 2 2.5-2" />
    <path d="M2 17c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
    <path d="M2 20.5c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0" />
  </svg>
);

const YogaSvg: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="5.5" r="2.1" />
    <path d="M12 9.5v4.5" />
    <path d="M6.5 14c1.5-2.5 3.5-3.5 5.5-3.5s4 1 5.5 3.5" />
    <path d="M5 18.5c2.2-1.8 4.8-2.2 7-2.2s4.8.4 7 2.2" />
    <path d="M8.5 19.5c1.2-.8 2.2-1 3.5-1s2.3.2 3.5 1" />
  </svg>
);

const SmartphoneOffSvg: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11.5 18h1" />
    <path d="M3.5 4.5 20.5 19.5" />
  </svg>
);

export const renderHabitIconGlyph = (iconId: HabitIconId, size = 16): React.ReactNode => {
  switch (iconId) {
    case 'dumbbell':
      return <Dumbbell size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'cardio':
      return <HeartPulse size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'running':
      return <RunningSvg size={size} />;
    case 'walking':
      return <Footprints size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'cycling':
      return <Bike size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'swimming':
      return <SwimmingSvg size={size} />;
    case 'yoga':
      return <YogaSvg size={size} />;
    case 'water':
      return <Droplet size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'apple':
      return <Apple size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'meal':
      return <Utensils size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'pizza':
      return <Pizza size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'drink':
      return <CupSoda size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'coffee':
      return <Coffee size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'sleep':
      return <Moon size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'wake-up':
      return <Sunrise size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'vitamins':
      return <Pill size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'no-phone':
      return <SmartphoneOffSvg size={size} />;
    case 'no-smoking':
      return <CigaretteOff size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'no-sugar':
      return <CandyOff size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'no-alcohol':
      return <WineOff size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'no-gaming':
      return <Gamepad2 size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'detox':
      return <Ban size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'book':
      return <Book size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'study':
      return <BookOpen size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'languages':
      return <Languages size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'writing':
      return <PenLine size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'coding':
      return <Code size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'focus':
      return <Target size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'music':
      return <Music size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'wallet':
      return <Wallet size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'savings':
      return <PiggyBank size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'work':
      return <Briefcase size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'general':
    default:
      return <CircleDot size={size} strokeWidth={1.85} aria-hidden="true" />;
  }
};

// Suppress unused import lint if Waves/Sparkles not needed directly here
void Waves;
void Sparkles;

export function inferHabitIcon(name: string): HabitIconId {
  const n = name.trim().toLowerCase();
  if (!n) return 'general';

  const hasAvoidPrefix = /\b(no|avoid|quit|stop|limit|less|zero|cut|without|skip|give up)\b/i.test(n);

  // 1. Negative / Avoid & Detox habits first
  if (
    /\b(scroll|scrolling|doomscroll|social\s*media|tiktok|instagram|reels|shorts|facebook|snapchat|reddit|twitter|screen\s*time|phone\s*free)\b/i.test(n) ||
    (hasAvoidPrefix && /\b(phone|smartphone|mobile|screen|media|youtube|tv|netflix|streaming)\b/i.test(n))
  ) {
    return 'no-phone';
  }

  if (/\b(smok|smoking|cigarette|cigarettes|vape|vaping|nicotine|tobacco|cigar)\b/i.test(n)) {
    return 'no-smoking';
  }

  if (
    hasAvoidPrefix &&
    /\b(sugar|sweets|candy|soda|dessert|chocolate|pastry|cake|donut|biscuit|cookies|added\s*sugar)\b/i.test(n)
  ) {
    return 'no-sugar';
  }

  if (hasAvoidPrefix && /\b(alcohol|drink|drinking|beer|wine|liquor|booze)\b/i.test(n)) {
    return 'no-alcohol';
  }

  if (
    hasAvoidPrefix &&
    /\b(junk|fast\s*food|pizza|burger|fries|fried|takeout|processed|snack|snacks|fap|porn|gambling)\b/i.test(n)
  ) {
    return 'detox';
  }

  if (hasAvoidPrefix && /\b(game|gaming|video\s*games?)\b/i.test(n)) {
    return 'no-gaming';
  }

  if (hasAvoidPrefix && /\b(caffeine|coffee|energy\s*drink)\b/i.test(n)) {
    return 'detox';
  }

  // 2. Fitness & Exercise
  if (/\b(gym|workout|work\s*out|lift|lifting|weights?|strength|dumbbell|bench|squat|deadlift|calisthenics|push\s*ups?|pull\s*ups?|crossfit|resistance)\b/i.test(n)) {
    return 'dumbbell';
  }
  if (/\b(run|running|jog|jogging|sprint|marathon|treadmill|5k|10k|half\s*marathon)\b/i.test(n)) {
    return 'running';
  }
  if (/\b(walk|walking|steps|step\s*goal|stroll|hike|hiking|brisk\s*walk)\b/i.test(n)) {
    return 'walking';
  }
  if (/\b(cycl|cycling|bike|biking|bicycle|peloton|spin|spinning)\b/i.test(n)) {
    return 'cycling';
  }
  if (/\b(swim|swimming|pool|laps)\b/i.test(n)) {
    return 'swimming';
  }
  if (/\b(yoga|meditat|meditation|mindful|mindfulness|breathwork|breathe|breathing|stretch|stretching|mobility|pilates|prayer|pray)\b/i.test(n)) {
    return 'yoga';
  }
  if (/\b(cardio|hiit|heart\s*rate|aerobic|aerobics|conditioning|endurance|jump\s*rope)\b/i.test(n)) {
    return 'cardio';
  }

  // 3. Health & Nutrition
  if (/\b(water|hydrat|hydration|drink\s*\d|liters?|ml\s*water|glass\s*of\s*water)\b/i.test(n)) {
    return 'water';
  }
  if (/\b(sleep|bedtime|bed\s*by|asleep|lights\s*out|nap)\b/i.test(n)) {
    return 'sleep';
  }
  if (/\b(wake|wake\s*up|get\s*up|morning\s*routine|sunrise|early\s*rise|alarm)\b/i.test(n)) {
    return 'wake-up';
  }
  if (/\b(fruit|apple|veggies?|vegetables?|salad|healthy\s*eat|eat\s*healthy|clean\s*eat|nutrition|greens|diet)\b/i.test(n)) {
    return 'apple';
  }
  if (/\b(meal|meals|cook|cooking|breakfast|lunch|dinner|protein|fasting|intermittent)\b/i.test(n)) {
    return 'meal';
  }
  if (/\b(coffee|tea|matcha|espresso)\b/i.test(n)) {
    return 'coffee';
  }
  if (/\b(vitamin|vitamins|supplement|supplements|creatine|pill|medicine|medication|omega)\b/i.test(n)) {
    return 'vitamins';
  }

  // 4. Learning, Focus & Creativity
  if (/\b(english|spanish|french|german|japanese|korean|chinese|mandarin|arabic|italian|portuguese|language|languages|vocab|vocabulary|duolingo|grammar)\b/i.test(n)) {
    return 'languages';
  }
  if (/\b(study|studying|learn|learning|course|lecture|exam|homework|revision|flashcards?|anki)\b/i.test(n)) {
    return 'study';
  }
  if (/\b(read|reading|book|books|pages|chapter|kindle|ebook|literature)\b/i.test(n)) {
    return 'book';
  }
  if (/\b(writ|writing|journal|journaling|diary|gratitude|essay|blog|notes?)\b/i.test(n)) {
    return 'writing';
  }
  if (/\b(code|coding|program|programming|software|algorithm|leetcode|github|build)\b/i.test(n)) {
    return 'coding';
  }
  if (/\b(music|guitar|piano|violin|drums?|instrument|sing|singing)\b/i.test(n)) {
    return 'music';
  }
  if (/\b(focus|deep\s*work|pomodoro|plan|planning|review|goal|goals|priorit)\b/i.test(n)) {
    return 'focus';
  }

  // 5. Finance & Work
  if (/\b(save\s*money|saving|savings|money|budget|budgeting|invest|investing|finance|expense|expenses|no\s*spend|wallet)\b/i.test(n)) {
    return 'wallet';
  }
  if (/\b(work|business|project|career|outreach|clients?|emails?|inbox)\b/i.test(n)) {
    return 'work';
  }

  // Fallback generic negative phrase check
  if (hasAvoidPrefix) {
    return 'detox';
  }

  return 'general';
}

export function resolveHabitIcon(habit: Pick<Habit, 'name' | 'icon' | 'iconMode'>): HabitIconId {
  if (habit.iconMode === 'manual' && isValidHabitIconId(habit.icon)) {
    return habit.icon;
  }
  return inferHabitIcon(habit.name);
}

interface HabitIconBadgeProps {
  habit?: Pick<Habit, 'name' | 'icon' | 'iconMode'>;
  iconId?: HabitIconId;
  size?: number;
  variant?: 'default' | 'compact' | 'preview';
  className?: string;
}

export const HabitIconBadge: React.FC<HabitIconBadgeProps> = React.memo(({
  habit,
  iconId,
  size = 15,
  variant = 'default',
  className = '',
}) => {
  const resolved: HabitIconId = iconId ?? (habit ? resolveHabitIcon(habit) : 'general');
  return (
    <span className={`habit-icon-badge ${variant} ${className}`} aria-hidden="true">
      {renderHabitIconGlyph(resolved, size)}
    </span>
  );
});
