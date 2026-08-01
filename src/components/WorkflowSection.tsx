import React from 'react';
import { motion } from 'motion/react';
import { Sliders, CheckSquare, Target, ArrowRight } from 'lucide-react';
import { THEMES, ThemeAccent } from '../themes';

interface WorkflowSectionProps {
  isDark: boolean;
  currentThemeId: ThemeAccent;
}

export default function WorkflowSection({ isDark, currentThemeId }: WorkflowSectionProps) {
  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;

  const steps = [
    {
      step: '01',
      icon: Sliders,
      title: 'Set Up Your Vibe',
      description: 'Choose between dark or light canvas modes and select your favorite color accent theme. Configure your display profile with your national flag.',
    },
    {
      step: '02',
      icon: CheckSquare,
      title: 'Plan & Categorize',
      description: 'Add tasks with due dates, priority tags (High, Medium, Low), and category buckets (Work, Personal, Study) for instant bento sorting.',
    },
    {
      step: '03',
      icon: Target,
      title: 'Execute with Deep Focus',
      description: 'Activate Deep Focus mode on any objective. Turn on procedural ambient loops to block background noise and maintain total concentration.',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-500 py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 inline-block">
            Simple Workflow
          </span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            How TaskNova Powers Your Day
          </h2>
          <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Three straightforward steps to transform chaos into structured daily achievement.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-3xl border p-7 relative overflow-hidden flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-950/70 border-white/10 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-800 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-3xl font-black font-mono bg-gradient-to-r ${currentTheme.titleGradient} bg-clip-text text-transparent`}>
                    {item.step}
                  </span>
                  <div className={`p-3 rounded-2xl bg-gradient-to-tr ${currentTheme.logoBg} text-white shadow-md`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  {item.title}
                </h3>

                <p className={`text-xs font-medium leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {item.description}
                </p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-600">
                  <ArrowRight className="w-6 h-6 text-emerald-500/60" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
