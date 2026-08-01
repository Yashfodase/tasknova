import React from 'react';
import { Target, ArrowUp, Sparkles, Heart } from 'lucide-react';
import { THEMES, ThemeAccent } from '../themes';

interface FooterProps {
  isDark: boolean;
  currentThemeId: ThemeAccent;
}

export default function Footer({ isDark, currentThemeId }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="app-footer"
      className={`border-t transition-all duration-300 mt-20 relative ${
        isDark
          ? 'bg-slate-950/90 border-white/10 text-slate-400'
          : 'bg-white border-slate-200 text-slate-600 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-dashed border-slate-800/20 dark:border-white/10">
          
          {/* Column 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-xl bg-gradient-to-tr ${currentTheme.logoBg} text-white`}>
                <Target className="w-5 h-5" />
              </div>
              <span className={`text-xl font-extrabold tracking-tight bg-gradient-to-r ${currentTheme.titleGradient} bg-clip-text text-transparent`}>
                TaskNova
              </span>
            </div>

            <p className="text-xs leading-relaxed max-w-sm font-medium">
TaskNova helps you manage tasks, organize your schedule, stay focused with Pomodoro, and track your productivity through a modern, fast, and intuitive workspace.             </p>

            <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-500">
              <Sparkles className="w-3.5 h-3.5" /> Client-Side Privacy Guaranteed
            </div>
          </div>

          {/* Column 2: Web Page Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button onClick={() => scrollToSection('features')} className="hover:text-emerald-500 transition-colors cursor-pointer">
                  Features Breakdown
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('how-it-works')} className="hover:text-emerald-500 transition-colors cursor-pointer">
                  Workflow Guide
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('demo')} className="hover:text-emerald-500 transition-colors cursor-pointer">
                  Interactive App Sandbox
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('faq')} className="hover:text-emerald-500 transition-colors cursor-pointer">
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Tech & Creator */}
          <div className="md:col-span-4 space-y-3">
            <h4 className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              Platform Specs
            </h4>
            <div className="space-y-2 text-xs font-medium">
              <p>• Built with React 18, TypeScript & Tailwind CSS</p>
              <p>• Web Audio API Procedural Synthesizer</p>
              <p>• Local Storage Encrypted State</p>
              <p className="pt-2 text-xs font-extrabold text-slate-300 dark:text-slate-200 flex items-center gap-1.5">
                <span>Created with</span> <Heart className="w-3.5 h-3.5 inline text-rose-500 fill-rose-500 animate-pulse" /> <span>by</span> <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-black tracking-wide">Yash Fodase</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <p>&copy; {currentYear} TaskNova Web Page by <span className="font-bold text-slate-200">Yash Fodase</span>. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className={`px-4 py-2 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-all duration-200 cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-white/10 text-slate-300 hover:text-white hover:bg-slate-800'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
