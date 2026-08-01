/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, CalendarPlus, SearchX } from 'lucide-react';

interface EmptyStateProps {
  isSearchActive: boolean;
  onClearSearch?: () => void;
  isDark: boolean;
}

export default function EmptyState({ isSearchActive, onClearSearch, isDark }: EmptyStateProps) {
  return (
    <div
      id="empty-state-card"
      className={`rounded-2xl border backdrop-blur-md p-8 md:p-12 text-center max-w-lg mx-auto flex flex-col items-center justify-center transition-all duration-300 ${
        isDark
          ? 'bg-slate-900/30 border-slate-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.05)]'
          : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      {isSearchActive ? (
        // Case A: No search results matching query
        <div className="space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-500/10 flex items-center justify-center text-slate-400 mx-auto animate-bounce">
            <SearchX className="w-8 h-8" />
          </div>
          
          <div>
            <h4 className={`text-base font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              No Matching Tasks
            </h4>
            <p className={`text-xs mt-2 max-w-xs mx-auto leading-normal ${isDark ? 'text-slate-400' : 'text-slate-550'}`}>
              We couldn't find any tasks that match your search query. Try typing something else or clear the search.
            </p>
          </div>

          {onClearSearch && (
            <button
              id="clear-search-btn"
              onClick={onClearSearch}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-all duration-300 cursor-pointer"
            >
              Clear Search Query
            </button>
          )}
        </div>
      ) : (
        // Case B: Absolutely zero tasks in the checklist (Complete Success!)
        <div className="space-y-6">
          {/* Beautiful Custom SVG Illustration with Glowing Gradients */}
          <div className="relative w-48 h-36 mx-auto flex items-center justify-center">
            {/* Glowing Backdrop Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 blur-xl animate-pulse" />
            
            <svg
              id="empty-illustration-svg"
              width="100%"
              height="100%"
              viewBox="0 0 160 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-md z-10"
            >
              {/* Checklist Board Outline */}
              <rect x="35" y="15" width="90" height="90" rx="12" fill={isDark ? '#0f172a' : '#f8fafc'} stroke={isDark ? '#334155' : '#cbd5e1'} strokeWidth="2" />
              {/* Clipboard Header */}
              <rect x="65" y="8" width="30" height="12" rx="4" fill={isDark ? '#1e293b' : '#e2e8f0'} stroke={isDark ? '#475569' : '#cbd5e1'} strokeWidth="1.5" />
              <circle cx="80" cy="14" r="3" fill="#10b981" />
              
              {/* Completed Lines (Glowing & Centered) */}
              {/* Custom SVG Checkmark 1 */}
              <circle cx="56" cy="40" r="6" fill="#10b981" fillOpacity="0.2" />
              <path d="M53 40.5L55 42.5L59 38.5" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="68" y="38" width="40" height="4" rx="2" fill={isDark ? '#475569' : '#94a3b8'} fillOpacity="0.5" />

              {/* Custom SVG Checkmark 2 */}
              <circle cx="56" cy="60" r="6" fill="#14b8a6" fillOpacity="0.2" />
              <path d="M53 60.5L55 62.5L59 58.5" stroke="#14b8a6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="68" y="58" width="35" height="4" rx="2" fill={isDark ? '#475569' : '#94a3b8'} fillOpacity="0.5" />

              {/* Custom SVG Checkmark 3 */}
              <circle cx="56" cy="80" r="6" fill="#059669" fillOpacity="0.2" />
              <path d="M53 80.5L55 82.5L59 78.5" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="68" y="78" width="42" height="4" rx="2" fill={isDark ? '#475569' : '#94a3b8'} fillOpacity="0.5" />
            </svg>

            {/* Little floating stars */}
            <div className="absolute top-4 right-8 text-amber-400 animate-pulse">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="absolute bottom-6 left-12 text-emerald-400 animate-pulse delay-75">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          <div>
            <h4 className={`text-lg font-bold flex items-center justify-center gap-2 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
              <span>Clean Slate!</span>
            </h4>
            <p className={`text-xs mt-2 max-w-xs mx-auto leading-normal ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              All caught up with your goals! Get a head start on tomorrow's lists or take a well-deserved break! 🧘‍♂️
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
