/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Task } from '../types';
import { Target, Award, Calendar } from 'lucide-react';
import { ThemeAccent, THEMES } from '../themes';

interface CategoriesBentoProps {
  tasks: Task[];
  isDark: boolean;
  currentThemeId?: ThemeAccent;
}

export default function CategoriesBento({ tasks, isDark, currentThemeId }: CategoriesBentoProps) {
  const currentTheme = THEMES[currentThemeId || 'emerald'] || THEMES.emerald;

  // Get tasks per category
  const getCounts = (cat: 'personal' | 'work' | 'study') => {
    const list = tasks.filter((t) => t.category === cat);
    const completedList = list.filter((t) => t.completed);
    return {
      total: list.length,
      completed: completedList.length,
    };
  };

  const personalCounts = getCounts('personal');
  const workCounts = getCounts('work');
  const studyCounts = getCounts('study');

  // Map ThemeAccent to their Tailwind base color prefixes cleanly
  const colorMap: Record<ThemeAccent, string> = {
    emerald: 'emerald',
    amethyst: 'purple',
    sunset: 'rose',
    oceanic: 'sky',
    nordic: 'slate',
  };
  const baseColor = colorMap[currentTheme.id] || 'emerald';

  // Dynamically compute a fun achievement badge based on actual state!
  const getAchievement = () => {
    const totalCount = tasks.length;
    const completedCount = tasks.filter((t) => t.completed).length;

    if (totalCount === 0) {
      return {
        title: 'Fresh Start',
        desc: 'Begin adding objectives to build your daily consistency!',
        badge: 'Get going 🚀',
      };
    }

    if (completedCount === totalCount) {
      return {
        title: 'Task Slayer!',
        desc: 'Absolute perfection. Every listed item completed with style.',
        badge: '100% Streak 🌌',
      };
    }

    if (workCounts.total > 0 && workCounts.completed === workCounts.total) {
      return {
        title: 'Workplace Guru',
        desc: 'Incredible focus! You cleared all professional goals.',
        badge: 'Productivity Elite 💼',
      };
    }

    if (studyCounts.total > 0 && studyCounts.completed === studyCounts.total) {
      return {
        title: 'Academic Master',
        desc: 'Knowledge is power. Every study target has been checked off.',
        badge: 'Genius Level 📚',
      };
    }

    if (personalCounts.total > 0 && personalCounts.completed === personalCounts.total) {
      return {
        title: 'Self-Care Pioneer',
        desc: 'Superb! You prioritized your lifestyle chores successfully.',
        badge: 'Balanced Mind 🧘‍♂️',
      };
    }

    // Default achievement showing current progression
    return {
      title: 'Consistency King',
      desc: `Finished ${completedCount} tasks so far. Keep making solid progress!`,
      badge: 'Leveling Up 🎯',
    };
  };

  const achievement = getAchievement();

  return (
    <div
      id="categories-counts-bento-card"
      className={`rounded-3xl border backdrop-blur-xl p-6 transition-all duration-300 shadow-xl flex flex-col justify-between gap-6 ${
        isDark
          ? `bg-white/5 border-white/10 ${currentTheme.borderHoverDark}`
          : `bg-white border-slate-200 ${currentTheme.borderHoverLight}`
      }`}
    >
      <div>
        <h3 className={`text-base font-bold mb-4 tracking-tight flex items-center gap-2 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
          <Target className={`w-5 h-5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
          <span>Categories distribution</span>
        </h3>

        {/* Categories List */}
        <div className="space-y-3.5">
          {/* Personal */}
          <div className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
            isDark 
              ? 'bg-purple-500/10 border-purple-500/20 text-purple-200' 
              : 'bg-purple-50 border-purple-100 text-purple-800 font-medium'
          }`}>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
              <span className="text-sm font-semibold capitalize">Personal</span>
            </div>
            <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${isDark ? 'bg-purple-500/20 text-purple-300' : 'bg-purple-100 text-purple-700'}`}>
              {personalCounts.completed} / {personalCounts.total}
            </span>
          </div>

          {/* Work */}
          <div className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
            isDark 
              ? 'bg-blue-500/10 border-blue-500/20 text-blue-200' 
              : 'bg-blue-50 border-blue-100 text-blue-800 font-medium'
          }`}>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
              <span className="text-sm font-semibold capitalize">Work</span>
            </div>
            <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${isDark ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-100 text-blue-700'}`}>
              {workCounts.completed} / {workCounts.total}
            </span>
          </div>

          {/* Study (Themed row) */}
          <div className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
            isDark 
              ? `bg-${baseColor}-500/10 border-${baseColor}-500/20 text-${baseColor}-200` 
              : `bg-${baseColor}-50 border-${baseColor}-100 text-${baseColor}-800 font-medium`
          }`}>
            <div className="flex items-center gap-3">
              <span className={`w-2 h-2 rounded-full bg-${baseColor}-500`} />
              <span className="text-sm font-semibold capitalize">Study ({currentTheme.name} vibe)</span>
            </div>
            <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
              isDark 
                ? `bg-${baseColor}-500/20 text-${baseColor}-300` 
                : `bg-${baseColor}-100 text-${baseColor}-700`
            }`}>
              {studyCounts.completed} / {studyCounts.total}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Achievement Card inside Bento */}
      <div className={`p-4 rounded-2xl border transition-colors ${
        isDark 
          ? 'bg-white/5 border-white/5' 
          : 'bg-gradient-to-br from-slate-50 to-slate-100/50 border-slate-200'
      }`}>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`}>
            Achievement
          </p>
          <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
            isDark 
              ? `bg-${baseColor}-500/20 text-${baseColor}-300` 
              : `bg-${baseColor}-100 text-${baseColor}-800`
          }`}>
            {achievement.badge}
          </span>
        </div>

        <p className={`text-sm font-extrabold flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          <Award className="w-4 h-4 text-amber-500" />
          <span>{achievement.title}</span>
        </p>
        <p className={`text-[11px] mt-1 line-clamp-2 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          {achievement.desc}
        </p>
      </div>
    </div>
  );
}
