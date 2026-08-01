import React from 'react';
import { motion } from 'motion/react';
import { Target, Palette, BarChart3, Tag, Globe, ShieldCheck, Sparkles, Headphones } from 'lucide-react';
import { THEMES, ThemeAccent } from '../themes';

interface FeaturesSectionProps {
  isDark: boolean;
  currentThemeId: ThemeAccent;
}

export default function FeaturesSection({ isDark, currentThemeId }: FeaturesSectionProps) {
  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;

  const features = [
    {
      icon: Target,
      color: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
      title: 'Deep Focus Engine with Ambient Audio',
      description: 'Lock into flow state using our integrated Pomodoro timer coupled with an offline Web Audio synthesizer that generates procedural Rain, Cosmic Rumble, and 8Hz Binaural Beats.',
      tag: 'Focus Mode',
    },
    {
      icon: Palette,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      title: 'Dynamic Theme & Accent Switcher',
      description: 'Personalize your visual workspace instantly. Switch seamlessly between Emerald, Amethyst, Sunset, Oceanic, and Nordic themes with matching glowing accents and gradients.',
      tag: 'Custom Themes',
    },
    {
      icon: BarChart3,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      title: 'Real-Time Productivity Analytics',
      description: 'Track your daily completion velocity, pending workload metrics, and category distribution with live progress rings and celebration canvas triggers upon task completion.',
      tag: 'Analytics',
    },
    {
      icon: Tag,
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      title: 'Smart Categorization & Overdue Alerts',
      description: 'Organize tasks into Work, Personal, or Study tags with high, medium, and low priority weighting, due date calendar pickers, and visual urgency badges.',
      tag: 'Organization',
    },
    {
      icon: Globe,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      title: 'Localized Profile & Regional Flags',
      description: 'Customize your workspace display identity with your name and country flag indicator, creating a personalized greeting card experience every time you log in.',
      tag: 'Identity',
    },
    {
      icon: ShieldCheck,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      title: '100% Client-Side Privacy',
      description: 'Your objectives and task history stay strictly on your device using encrypted browser local storage. Zero cloud tracking, zero external telemetry, zero latency.',
      tag: 'Privacy',
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> Capabilities
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Everything you need to master your daily workflow
          </h2>
          <p className={`text-base font-medium leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Built for developers, students, and professionals who demand a high-speed, distraction-free environment with intelligent focus tooling.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`rounded-3xl border p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] ${
                isDark
                  ? 'bg-slate-950/60 border-white/10 hover:border-white/20 text-slate-100'
                  : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl border ${feat.color}`}>
                    <feat.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                    isDark ? 'bg-white/5 text-slate-400' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {feat.tag}
                  </span>
                </div>

                <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  {feat.title}
                </h3>

                <p className={`text-xs font-medium leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {feat.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-dashed border-slate-800/10 dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-emerald-500">
                <span>Included in TaskNova</span>
                <span>✓</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
