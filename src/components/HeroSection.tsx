import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Play, Headphones, Shield, Zap, Target, Palette, CheckCircle2 } from 'lucide-react';
import { THEMES, ThemeAccent } from '../themes';

interface HeroSectionProps {
  isDark: boolean;
  currentThemeId: ThemeAccent;
  taskCount: number;
  completedCount: number;
}

export default function HeroSection({
  isDark,
  currentThemeId,
  taskCount,
  completedCount,
}: HeroSectionProps) {
  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const completionPercent = taskCount > 0 ? Math.round((completedCount / taskCount) * 100) : 100;

  return (
    <section id="hero-section" className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Text Content */}
          <div className="lg:col-span-12 max-w-3xl mx-auto space-y-6 text-center">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold transition-all duration-300"
              style={{
                backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(16,185,129,0.08)',
                borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(16,185,129,0.2)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className={`bg-gradient-to-r ${currentTheme.titleGradient} bg-clip-text text-transparent`}>
               AI-Powered Productivity Workspace
              </span>
              <span className="text-[10px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                2026 Edition
              </span>
            </motion.div>

            {/* Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] ${
                isDark ? 'text-slate-100' : 'text-slate-900'
              }`}
            >
              Organize your day.{' '}
              <span className={`bg-gradient-to-r ${currentTheme.titleGradient} bg-clip-text text-transparent`}>
                Focus deep.
              </span>{' '}
              Achieve your goals.
            </motion.h1>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-base sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0 ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              TaskNova combines procedural Web Audio ambient synthesizer loops, dynamic color themes, real-time analytics, and deep Pomodoro focus modes into a single, high-performance web experience.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-3 pt-2"
            >
              <motion.button
                id="hero-launch-demo-btn"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollToSection('demo')}
                className={`py-3.5 px-6 rounded-2xl text-white font-extrabold text-sm transition-all duration-300 cursor-pointer flex items-center gap-2.5 shadow-xl bg-gradient-to-r ${currentTheme.progressGradient} ${currentTheme.progressGlow}`}
              >
                Launch Workspace <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                id="hero-explore-features-btn"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollToSection('features')}
                className={`py-3.5 px-5 rounded-2xl border font-bold text-sm transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                  isDark
                    ? 'border-white/10 bg-slate-900/60 text-slate-200 hover:bg-slate-800 hover:text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-sm'
                }`}
              >
                <Zap className="w-4 h-4 text-amber-400" /> Discover Features
              </motion.button>
            </motion.div>

            {/* Key Feature Highlights Checklist */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap justify-center items-center gap-6 pt-4 border-t border-slate-800/20 dark:border-white/10"
            >
              {[
                { icon: Shield, title: '100% Local Privacy' },
                { icon: Headphones, title: 'Procedural Audio' },
                { icon: Palette, title: '5 Dynamic Themes' },
              ].map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-slate-400">
                  <feat.icon className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{feat.title}</span>
                </div>
              ))}
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
