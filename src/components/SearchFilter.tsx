/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Search, CalendarDays, ArrowUpDown, Filter, RotateCcw } from 'lucide-react';
import { FilterStatus, DateFilter } from '../types';
import { ThemeAccent, THEMES } from '../themes';

interface SearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  categoryFilter: string;
  onCategoryFilterChange: (cat: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (prio: string) => void;
  dateFilter: DateFilter;
  onDateFilterChange: (dateF: DateFilter) => void;
  sortBy: 'date' | 'priority';
  onSortChange: (sort: 'date' | 'priority') => void;
  onResetFilters: () => void;
  isDark: boolean;
  currentThemeId?: ThemeAccent;
}

export default function SearchFilter({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  dateFilter,
  onDateFilterChange,
  sortBy,
  onSortChange,
  onResetFilters,
  isDark,
  currentThemeId,
}: SearchFilterProps) {
  const currentTheme = THEMES[currentThemeId || 'emerald'] || THEMES.emerald;

  const filterOptions: { val: FilterStatus; label: string }[] = [
    { val: 'all', label: 'All Tasks' },
    { val: 'pending', label: 'Pending' },
    { val: 'completed', label: 'Completed' },
  ];

  const hasActiveFilters =
    searchQuery !== '' ||
    activeFilter !== 'all' ||
    categoryFilter !== 'all' ||
    priorityFilter !== 'all' ||
    dateFilter !== 'all';

  return (
    <div
      id="search-filter-card"
      className={`rounded-3xl border backdrop-blur-xl p-5 transition-all duration-300 shadow-xl space-y-4 ${
        isDark
          ? `bg-white/5 border-[rgba(255,255,255,0.08)] ${currentTheme.borderHoverDark}`
          : `bg-white border-slate-200/80 ${currentTheme.borderHoverLight}`
      }`}
    >
      {/* Search Bar */}
      <div className="relative">
        <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
        <input
          id="task-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks by title, description or notes..."
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all duration-300 focus:outline-none focus:ring-2 ${
            isDark
              ? 'bg-slate-950/40 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-emerald-500/50'
              : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-emerald-400'
          }`}
        />
      </div>

      {/* Multi-Filter Dropdowns Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        {/* Category Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">Category</label>
          <select
            value={categoryFilter}
            onChange={(e) => onCategoryFilterChange(e.target.value)}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-semibold focus:outline-none ${
              isDark ? 'bg-slate-950/60 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <option value="all">All Categories 🌐</option>
            <option value="personal">Personal 👤</option>
            <option value="work">Work 💼</option>
            <option value="study">Study 📚</option>
            <option value="health">Health & Fitness 🏃</option>
            <option value="finance">Finance & Budget 💳</option>
          </select>
        </div>

        {/* Priority Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">Priority</label>
          <select
            value={priorityFilter}
            onChange={(e) => onPriorityFilterChange(e.target.value)}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-semibold focus:outline-none ${
              isDark ? 'bg-slate-950/60 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <option value="all">All Priorities 🔥</option>
            <option value="high">High Priority Only 🔴</option>
            <option value="medium">Medium Priority Only 🟡</option>
            <option value="low">Low Priority Only 🟢</option>
          </select>
        </div>

        {/* Date Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">Due Date</label>
          <select
            value={dateFilter}
            onChange={(e) => onDateFilterChange(e.target.value as DateFilter)}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-semibold focus:outline-none ${
              isDark ? 'bg-slate-950/60 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <option value="all">Any Date 📅</option>
            <option value="today">Due Today ⏳</option>
            <option value="this_week">Due This Week 📆</option>
            <option value="overdue">Overdue Items 🚨</option>
            <option value="has_date">Has Due Date 📌</option>
          </select>
        </div>
      </div>

      {/* Status Segmented Bar & Reset Filter row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-dashed border-slate-700/20 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className={`p-1 rounded-xl flex gap-1 ${isDark ? 'bg-slate-950/60 border border-slate-800/80' : 'bg-slate-100 border border-slate-200/50'}`}>
            {filterOptions.map((opt) => {
              const isActive = activeFilter === opt.val;
              return (
                <motion.button
                  key={opt.val}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onFilterChange(opt.val)}
                  className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition-all select-none cursor-pointer ${
                    isActive
                      ? `bg-gradient-to-r ${currentTheme.progressGradient} text-white shadow-md font-bold`
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </motion.button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={onResetFilters}
              className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10 text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
              title="Reset all search filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </motion.button>
          )}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Sort:</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSortChange('date')}
            className={`py-1.5 px-3 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
              sortBy === 'date'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-transparent border-slate-800 text-slate-400'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" /> Date
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSortChange('priority')}
            className={`py-1.5 px-3 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
              sortBy === 'priority'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-transparent border-slate-800 text-slate-400'
            }`}
          >
            <ArrowUpDown className="w-3.5 h-3.5" /> Priority
          </motion.button>
        </div>
      </div>
    </div>
  );
}
