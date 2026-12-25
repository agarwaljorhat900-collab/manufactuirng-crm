import type { ThemeMode } from '@/types';

export const THEME_STORAGE_KEY = 'mfg-pro-theme';
export const DEFAULT_THEME: ThemeMode = 'light';

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export type BreakpointKey = keyof typeof BREAKPOINTS;
