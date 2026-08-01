import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { THEMES, ThemeAccent } from '../themes';

interface FAQSectionProps {
  isDark: boolean;
  currentThemeId: ThemeAccent;
}

export default function FAQSection({ isDark, currentThemeId }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Open first question by default
  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;

  const faqs = [
    {
      q: 'Is TaskNova a cloud app or a client-side web page?',
      a: 'TaskNova is a fast, client-side web page platform. All task data, focus session logs, and profile preferences run directly in your browser and persist safely using local storage with zero server latency.',
    },
    {
      q: 'How does the Deep Focus ambient sound synthesizer work?',
      a: 'The ambient sound engine uses the browser\'s native Web Audio API to procedurally synthesize sound waves (such as 70Hz cosmic rumble, generative rain noise, and 8Hz binaural beats). It requires no external audio streaming, downloads, or network connection.',
    },
    {
      q: 'Can I switch between light/dark modes and accent color themes?',
      a: 'Yes! TaskNova includes 5 curated color themes (Emerald, Amethyst, Sunset, Oceanic, and Nordic) along with instant Light and Dark canvas toggles. Your theme preference is saved automatically.',
    },
    {
      q: 'Is my task data stored privately on my device?',
      a: 'Absolutely. We respect your data privacy completely. No tasks or personal information are sent to external tracking servers or third-party analytical tools.',
    },
    {
      q: 'Can I set custom task priorities, categories, and deadlines?',
      a: 'Yes. Tasks support High, Medium, and Low priorities, along with Work, Personal, and Study category tags. You can set due dates to receive visual urgency badges when tasks are near or overdue.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400 py-1 px-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 inline-block">
            Questions & Answers
          </span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Frequently Asked Questions
          </h2>
          <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Everything you need to know about TaskNova's architecture and features.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isDark
                    ? 'bg-slate-950/60 border-white/10'
                    : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className={`w-full py-4 px-6 text-left flex items-center justify-between gap-4 font-bold text-sm cursor-pointer transition-colors ${
                    isDark ? 'text-slate-100 hover:bg-white/5' : 'text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180 text-emerald-500' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className={`px-6 pb-5 pt-1 text-xs font-medium leading-relaxed border-t border-dashed ${
                        isDark ? 'text-slate-400 border-white/10' : 'text-slate-600 border-slate-100'
                      }`}>
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
