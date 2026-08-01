/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, AlertCircle, Plus, CheckCircle, Clock } from 'lucide-react';
import { Task } from '../types';
import { ThemeAccent, THEMES } from '../themes';

interface CalendarViewProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  isDark: boolean;
  currentThemeId?: ThemeAccent;
  addToast?: (msg: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
}

export default function CalendarView({
  tasks,
  onToggleComplete,
  onEdit,
  isDark,
  currentThemeId,
  addToast,
}: CalendarViewProps) {
  const currentTheme = THEMES[currentThemeId || 'emerald'] || THEMES.emerald;
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Navigation handlers
  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Days calculations
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyLeadingDays = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  // Group tasks by dueDate (YYYY-MM-DD)
  const tasksByDate: Record<string, Task[]> = {};
  tasks.forEach((t) => {
    if (t.dueDate) {
      if (!tasksByDate[t.dueDate]) tasksByDate[t.dueDate] = [];
      tasksByDate[t.dueDate].push(t);
    }
  });

  const todayStr = new Date().toISOString().split('T')[0];

  const selectedDateTasks = tasksByDate[selectedDateStr] || [];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Calendar Header */}
      <div className={`rounded-3xl border backdrop-blur-xl p-6 transition-all duration-300 shadow-xl ${
        isDark ? 'bg-slate-950/80 border-white/10 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl bg-gradient-to-tr ${currentTheme.logoBg} text-white`}>
              <CalendarIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                {monthNames[month]} {year}
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                Click any day to view or manage scheduled tasks
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevMonth}
              className={`p-2.5 rounded-2xl border transition-colors ${
                isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
              title="Previous Month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-4 py-2 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold hover:bg-emerald-500/20"
            >
              Today
            </button>
            <button
              onClick={nextMonth}
              className={`p-2.5 rounded-2xl border transition-colors ${
                isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
              title="Next Month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {emptyLeadingDays.map((_, idx) => (
            <div key={`empty-${idx}`} className="h-20 sm:h-24 rounded-2xl bg-slate-900/10 dark:bg-slate-900/20 opacity-30" />
          ))}

          {daysArray.map((day) => {
            const formattedDay = day.toString().padStart(2, '0');
            const formattedMonth = (month + 1).toString().padStart(2, '0');
            const dateStr = `${year}-${formattedMonth}-${formattedDay}`;

            const dayTasks = tasksByDate[dateStr] || [];
            const isToday = dateStr === todayStr;
            const isSelected = dateStr === selectedDateStr;

            const hasOverdue = dayTasks.some((t) => !t.completed && new Date(t.dueDate!) < new Date(todayStr));

            return (
              <motion.button
                key={dateStr}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedDateStr(dateStr)}
                className={`h-20 sm:h-24 p-2 rounded-2xl border transition-colors text-left flex flex-col justify-between relative cursor-pointer ${
                  isSelected
                    ? `border-emerald-500 ring-2 ring-emerald-500/20 ${isDark ? 'bg-emerald-500/10' : 'bg-emerald-50'}`
                    : isToday
                    ? `${isDark ? 'bg-slate-900 border-emerald-500/40' : 'bg-emerald-50/50 border-emerald-200'}`
                    : isDark
                    ? 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-800/40'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs sm:text-sm font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                      isToday
                        ? 'bg-emerald-500 text-white'
                        : isDark
                        ? 'text-slate-300'
                        : 'text-slate-700'
                    }`}
                  >
                    {day}
                  </span>

                  {hasOverdue && (
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" title="Has Overdue Task" />
                  )}
                </div>

                {/* Task Indicators */}
                <div className="space-y-1 overflow-hidden">
                  {dayTasks.slice(0, 2).map((t) => (
                    <div
                      key={t.id}
                      className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-lg truncate ${
                        t.completed
                          ? 'line-through bg-slate-800/50 text-slate-500'
                          : t.priority === 'high'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {t.title}
                    </div>
                  ))}
                  {dayTasks.length > 2 && (
                    <p className="text-[9px] font-bold text-slate-400 pl-1">
                      +{dayTasks.length - 2} more
                    </p>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Details Panel */}
      <div className={`rounded-3xl border backdrop-blur-xl p-6 transition-all duration-300 shadow-xl ${
        isDark ? 'bg-slate-950/80 border-white/10 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        <h3 className="text-lg font-extrabold flex items-center gap-2 mb-4">
          <CalendarIcon className="w-5 h-5 text-emerald-400" />
          <span>Tasks for {new Date(selectedDateStr + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}</span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold ml-auto">
            {selectedDateTasks.length} {selectedDateTasks.length === 1 ? 'task' : 'tasks'}
          </span>
        </h3>

        {selectedDateTasks.length > 0 ? (
          <div className="space-y-3">
            {selectedDateTasks.map((t) => (
              <div
                key={t.id}
                className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${
                  isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onToggleComplete(t.id)}
                    className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      t.completed ? 'bg-emerald-500 border-transparent text-white' : 'border-slate-500'
                    }`}
                  >
                    {t.completed && <CheckCircle className="w-3.5 h-3.5" />}
                  </button>
                  <div>
                    <h4 className={`text-sm font-bold ${t.completed ? 'line-through text-slate-500' : ''}`}>
                      {t.title}
                    </h4>
                    <p className="text-xs text-slate-400">
                      Category: <span className="capitalize font-semibold">{t.category}</span> • Priority: <span className="capitalize font-semibold">{t.priority}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onEdit(t)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-300 hover:bg-slate-700"
                >
                  Edit Task
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400 text-sm">
            <Clock className="w-8 h-8 mx-auto mb-2 opacity-40" />
            No tasks scheduled for this date.
          </div>
        )}
      </div>
    </div>
  );
}
