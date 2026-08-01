/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Layers, CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';
import { ThemeAccent, THEMES } from '../themes';

interface StatsSectionProps {
  total: number;
  completed: number;
  pending: number;
  isDark: boolean;
  currentThemeId?: ThemeAccent;
}

export default function StatsSection({ total, completed, pending, isDark, currentThemeId }: StatsSectionProps) {
  const currentTheme = THEMES[currentThemeId || 'emerald'] || THEMES.emerald;

  // Calculate completion percentage
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Determine dynamic encouragement tagline based on progress
  const getMotivationalMessage = () => {
    if (total === 0) return 'No tasks created yet. Get started by adding one!';
    if (percentage === 0) return 'Let\'s start on your goals today!';
    if (percentage < 40) return 'Nice start! Keep the momentum. 👍';
    if (percentage < 70) return 'Fantastic! You\'re over halfway there. 🚀';
    if (percentage < 100) return 'So close! Just a few more. 💪';
    return 'Outstanding! You cleared all tasks! 🏆';
  };

  return (
    <motion.div
      id="stat-progress-bento-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`rounded-3xl border backdrop-blur-xl p-6 transition-colors duration-300 shadow-xl flex flex-col justify-between gap-5 ${
        isDark
          ? `bg-white/5 border-white/10 ${currentTheme.borderHoverDark}`
          : `bg-white border-slate-200 ${currentTheme.borderHoverLight}`
      }`}
    >
      {/* Top Header Row of Bento */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className={`text-lg font-bold tracking-tight ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
            Daily Progress
          </h2>
          <p className={`text-xs mt-0.5 leading-snug font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {getMotivationalMessage()}
          </p>
        </div>
        <motion.span
          key={percentage}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          id="rate-[percentage]"
          className={`text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${currentTheme.titleGradient}`}
        >
          {percentage}%
        </motion.span>
      </div>

      <div className="space-y-5">
        {/* Progress Bar */}
        <div id="progress-bar-track" className={`w-full h-3 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
          <motion.div
            id="progress-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`h-full rounded-full bg-gradient-to-r ${currentTheme.progressGradient} ${currentTheme.progressGlow}`}
          />
        </div>

        {/* 3-Cell Counts Grid inside Bento */}
        <div className="grid grid-cols-3 gap-2.5 text-center">
          {/* Total Cells */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            className={`rounded-2xl p-2.5 transition-colors ${isDark ? 'bg-white/5' : 'bg-slate-50'}`}
          >
            <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Total</p>
            <motion.p key={total} initial={{ scale: 0.8 }} animate={{ scale: 1 }} id="stat-val-total" className={`text-xl font-extrabold mt-0.5 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>{total}</motion.p>
          </motion.div>

          {/* Completed Cells */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            className={`rounded-2xl p-2.5 transition-colors ${
              isDark 
                ? `bg-${currentTheme.id}-500/15`
                : `bg-${currentTheme.id}-50`
            }`}
          >
            <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`}>Done</p>
            <motion.p key={completed} initial={{ scale: 0.8 }} animate={{ scale: 1 }} id="stat-val-completed" className={`text-xl font-extrabold mt-0.5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`}>{completed}</motion.p>
          </motion.div>

          {/* Pending Cells */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            className={`rounded-2xl p-2.5 transition-colors ${isDark ? 'bg-rose-500/10' : 'bg-rose-50'}`}
          >
            <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-rose-500/70' : 'text-rose-700'}`}>Left</p>
            <motion.p key={pending} initial={{ scale: 0.8 }} animate={{ scale: 1 }} id="stat-val-pending" className={`text-xl font-extrabold mt-0.5 ${isDark ? 'text-rose-400' : 'text-rose-750'}`}>{pending}</motion.p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
