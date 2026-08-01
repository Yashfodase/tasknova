/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ThemeAccent = 'emerald' | 'amethyst' | 'sunset' | 'oceanic' | 'nordic';

export interface ThemeConfig {
  id: ThemeAccent;
  name: string;
  emoji: string;
  
  // Font/Gradient setups for standard light / dark
  titleGradient: string;
  taglineColor: {
    dark: string;
    light: string;
  };
  
  // Logo Background
  logoBg: string;
  logoGlow: string;
  
  // Accent Text & Badges
  textAccent: string;
  textAccentLightOnDark: string;
  textAccentMutedOnDark: string;
  badgeDark: string;
  badgeLight: string;

  // Border hovers for cards
  borderHoverDark: string;
  borderHoverLight: string;
  
  // Progress/Streak colors
  progressGradient: string;
  progressGlow: string;
  streakBgDark: string;
  streakBgLight: string;
  
  // Form focus styles
  focusRingDark: string;
  focusRingLight: string;
  
  // Submit action triggers
  btnGradient: string;
  
  // Backgrounds of app layout
  backgroundDark: string;
  ambientGlows: {
    color1: string;
    color2: string;
  };
}

export const THEMES: Record<ThemeAccent, ThemeConfig> = {
  emerald: {
    id: 'emerald',
    name: 'Emerald Aurora',
    emoji: '🌿',
    titleGradient: 'from-emerald-500 to-teal-400',
    taglineColor: {
      dark: 'text-emerald-400',
      light: 'text-emerald-600',
    },
    logoBg: 'from-emerald-500 to-teal-500',
    logoGlow: 'shadow-emerald-500/25',
    textAccent: 'text-emerald-500',
    textAccentLightOnDark: 'text-emerald-400',
    textAccentMutedOnDark: 'text-emerald-500/70',
    badgeDark: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    badgeLight: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    borderHoverDark: 'hover:border-emerald-500/30',
    borderHoverLight: 'hover:border-emerald-300',
    progressGradient: 'from-emerald-500 to-teal-500',
    progressGlow: 'shadow-[0_0_15px_rgba(16,185,129,0.4)]',
    streakBgDark: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    streakBgLight: 'bg-emerald-50 border-emerald-100 text-emerald-800',
    focusRingDark: 'focus:border-emerald-500/50 focus:ring-emerald-500/20',
    focusRingLight: 'focus:border-emerald-400 focus:ring-emerald-400/20',
    btnGradient: 'from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 hover:shadow-[0_4px_20px_rgba(16,185,129,0.3)]',
    backgroundDark: 'radial-gradient(at 0% 0%, #022c22 0%, transparent 45%), radial-gradient(at 100% 100%, #115e59 0%, transparent 45%), radial-gradient(at 50% 50%, #040d0a 0%, #020604 100%)',
    ambientGlows: {
      color1: 'bg-emerald-600/10 dark:bg-emerald-500/10',
      color2: 'bg-teal-600/10 dark:bg-teal-500/10'
    }
  },
  amethyst: {
    id: 'amethyst',
    name: 'Amethyst Nebula',
    emoji: '🌌',
    titleGradient: 'from-purple-500 to-pink-500',
    taglineColor: {
      dark: 'text-purple-400',
      light: 'text-purple-600',
    },
    logoBg: 'from-purple-500 to-pink-500',
    logoGlow: 'shadow-purple-500/25',
    textAccent: 'text-purple-500',
    textAccentLightOnDark: 'text-purple-400',
    textAccentMutedOnDark: 'text-purple-500/70',
    badgeDark: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
    badgeLight: 'bg-purple-50 text-purple-700 border-purple-200/80',
    borderHoverDark: 'hover:border-purple-500/30',
    borderHoverLight: 'hover:border-purple-300',
    progressGradient: 'from-purple-500 to-pink-500',
    progressGlow: 'shadow-[0_0_15px_rgba(168,85,247,0.4)]',
    streakBgDark: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
    streakBgLight: 'bg-purple-50 border-purple-100 text-purple-800',
    focusRingDark: 'focus:border-purple-500/50 focus:ring-purple-500/20',
    focusRingLight: 'focus:border-purple-400 focus:ring-purple-400/20',
    btnGradient: 'from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 hover:shadow-[0_4px_20px_rgba(168,85,247,0.3)]',
    backgroundDark: 'radial-gradient(at 0% 0%, #1e114a 0%, transparent 45%), radial-gradient(at 100% 100%, #581c4e 0%, transparent 45%), radial-gradient(at 50% 50%, #0d061c 0%, #05020a 100%)',
    ambientGlows: {
      color1: 'bg-purple-600/10 dark:bg-purple-500/10',
      color2: 'bg-pink-600/10 dark:bg-pink-500/10'
    }
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset Flare',
    emoji: '☀️',
    titleGradient: 'from-rose-500 to-amber-500',
    taglineColor: {
      dark: 'text-rose-400',
      light: 'text-rose-600',
    },
    logoBg: 'from-rose-500 to-amber-500',
    logoGlow: 'shadow-rose-500/25',
    textAccent: 'text-rose-500',
    textAccentLightOnDark: 'text-rose-400',
    textAccentMutedOnDark: 'text-rose-500/70',
    badgeDark: 'bg-rose-500/10 border-rose-500/20 text-rose-400',
    badgeLight: 'bg-rose-50 text-rose-700 border-rose-200/80',
    borderHoverDark: 'hover:border-rose-500/30',
    borderHoverLight: 'hover:border-rose-300',
    progressGradient: 'from-rose-500 to-amber-500',
    progressGlow: 'shadow-[0_0_15px_rgba(244,63,94,0.4)]',
    streakBgDark: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
    streakBgLight: 'bg-rose-50 border-rose-100 text-rose-800',
    focusRingDark: 'focus:border-rose-500/50 focus:ring-rose-500/20',
    focusRingLight: 'focus:border-rose-400 focus:ring-rose-400/20',
    btnGradient: 'from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 hover:shadow-[0_4px_20px_rgba(244,63,94,0.3)]',
    backgroundDark: 'radial-gradient(at 0% 0%, #2e0817 0%, transparent 45%), radial-gradient(at 100% 100%, #2e1a05 0%, transparent 45%), radial-gradient(at 50% 50%, #0c0205 0%, #030101 100%)',
    ambientGlows: {
      color1: 'bg-rose-600/10 dark:bg-rose-500/10',
      color2: 'bg-amber-600/10 dark:bg-amber-500/10'
    }
  },
  oceanic: {
    id: 'oceanic',
    name: 'Oceanic Abyss',
    emoji: '🌊',
    titleGradient: 'from-blue-500 to-cyan-400',
    taglineColor: {
      dark: 'text-blue-400',
      light: 'text-blue-600',
    },
    logoBg: 'from-blue-500 to-cyan-500',
    logoGlow: 'shadow-blue-500/25',
    textAccent: 'text-blue-500',
    textAccentLightOnDark: 'text-blue-400',
    textAccentMutedOnDark: 'text-blue-500/70',
    badgeDark: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    badgeLight: 'bg-blue-50 text-blue-700 border-blue-200/80',
    borderHoverDark: 'hover:border-blue-500/30',
    borderHoverLight: 'hover:border-blue-300',
    progressGradient: 'from-blue-500 to-cyan-500',
    progressGlow: 'shadow-[0_0_15px_rgba(59,130,246,0.4)]',
    streakBgDark: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    streakBgLight: 'bg-blue-50 border-blue-100 text-blue-800',
    focusRingDark: 'focus:border-blue-500/50 focus:ring-blue-500/20',
    focusRingLight: 'focus:border-blue-400 focus:ring-blue-400/20',
    btnGradient: 'from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 hover:shadow-[0_4px_20px_rgba(59,130,246,0.3)]',
    backgroundDark: 'radial-gradient(at 0% 0%, #031e3b 0%, transparent 45%), radial-gradient(at 100% 100%, #094750 0%, transparent 45%), radial-gradient(at 50% 50%, #020b14 0%, #010408 100%)',
    ambientGlows: {
      color1: 'bg-blue-600/10 dark:bg-blue-500/10',
      color2: 'bg-cyan-600/10 dark:bg-cyan-500/10'
    }
  },
  nordic: {
    id: 'nordic',
    name: 'Nordic Frost',
    emoji: '❄️',
    titleGradient: 'from-slate-400 to-slate-200',
    taglineColor: {
      dark: 'text-slate-400',
      light: 'text-slate-600',
    },
    logoBg: 'from-slate-600 to-slate-400',
    logoGlow: 'shadow-slate-500/25',
    textAccent: 'text-slate-500',
    textAccentLightOnDark: 'text-slate-400',
    textAccentMutedOnDark: 'text-slate-500/70',
    badgeDark: 'bg-slate-500/10 border-slate-500/20 text-slate-400',
    badgeLight: 'bg-slate-100 text-slate-700 border-slate-300/80',
    borderHoverDark: 'hover:border-slate-500/30',
    borderHoverLight: 'hover:border-slate-300',
    progressGradient: 'from-slate-500 to-slate-450',
    progressGlow: 'shadow-[0_0_15px_rgba(100,116,139,0.4)]',
    streakBgDark: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
    streakBgLight: 'bg-slate-50 border-slate-200 text-slate-800',
    focusRingDark: 'focus:border-slate-500/50 focus:ring-slate-500/20',
    focusRingLight: 'focus:border-slate-450 focus:ring-slate-450/20',
    btnGradient: 'from-slate-600 to-slate-500 hover:from-slate-500 hover:to-slate-450 hover:shadow-[0_4px_20px_rgba(100,116,139,0.3)]',
    backgroundDark: 'radial-gradient(at 0% 0%, #1c2331 0%, transparent 45%), radial-gradient(at 100% 100%, #202b3c 0%, transparent 45%), radial-gradient(at 50% 50%, #0a0e17 0%, #030508 100%)',
    ambientGlows: {
      color1: 'bg-slate-600/10 dark:bg-slate-500/10',
      color2: 'bg-zinc-600/10 dark:bg-zinc-500/10'
    }
  }
};
