/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PlusCircle,
  Edit3,
  X,
  Calendar,
  AlertTriangle,
  Layers,
  Type,
  FileText,
  Paperclip,
  Bell,
  Hourglass,
} from 'lucide-react';
import { Task, TaskPriority, TaskCategory, TaskAttachment } from '../types';
import { ThemeAccent, THEMES } from '../themes';

interface TaskFormProps {
  onSubmitTask: (
    title: string,
    description: string,
    priority: TaskPriority,
    category: TaskCategory,
    dueDate?: string,
    reminder?: string,
    notes?: string,
    attachments?: TaskAttachment[],
    estimatedTime?: string
  ) => void;
  initialTask?: Task | null;
  onCancelEdit?: () => void;
  isDark: boolean;
  currentThemeId?: ThemeAccent;
}

export default function TaskForm({
  onSubmitTask,
  initialTask,
  onCancelEdit,
  isDark,
  currentThemeId,
}: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [category, setCategory] = useState<TaskCategory>('personal');
  const [dueDate, setDueDate] = useState('');
  const [reminder, setReminder] = useState('');
  const [notes, setNotes] = useState('');
  const [estimatedTime, setEstimatedTime] = useState('30m');
  const [attachments, setAttachments] = useState<TaskAttachment[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const currentTheme = THEMES[currentThemeId || 'emerald'] || THEMES.emerald;

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDescription(initialTask.description);
      setPriority(initialTask.priority);
      setCategory(initialTask.category);
      setDueDate(initialTask.dueDate || '');
      setReminder(initialTask.reminder || '');
      setNotes(initialTask.notes || '');
      setEstimatedTime(initialTask.estimatedTime || '30m');
      setAttachments(initialTask.attachments || []);
      if (initialTask.notes || initialTask.attachments?.length || initialTask.reminder) {
        setShowAdvanced(true);
      }
    } else {
      resetForm();
    }
  }, [initialTask]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('personal');
    setDueDate('');
    setReminder('');
    setNotes('');
    setEstimatedTime('30m');
    setAttachments([]);
    setShowAdvanced(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event: ProgressEvent<FileReader>) => {
        const url = event.target?.result as string;
        const newAttachment: TaskAttachment = {
          id: `att-${Date.now()}-${Math.random()}`,
          name: file.name,
          url,
          type: file.type.includes('image') ? 'image' : file.type.includes('pdf') ? 'pdf' : 'other',
          size: file.size,
        };
        setAttachments((prev) => [...prev, newAttachment]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmitTask(
      title.trim(),
      description.trim(),
      priority,
      category,
      dueDate || undefined,
      reminder || undefined,
      notes || undefined,
      attachments,
      estimatedTime
    );
    resetForm();
  };

  const themedFocusClassLight =
    currentTheme.id === 'amethyst'
      ? 'focus:border-fuchsia-400 focus:ring-fuchsia-400/20'
      : currentTheme.id === 'sunset'
      ? 'focus:border-rose-400 focus:ring-rose-400/20'
      : currentTheme.id === 'oceanic'
      ? 'focus:border-sky-400 focus:ring-sky-400/20'
      : currentTheme.id === 'nordic'
      ? 'focus:border-slate-400 focus:ring-slate-400/20'
      : 'focus:border-emerald-400 focus:ring-emerald-400/20';

  const themedFocusClassDark =
    currentTheme.id === 'amethyst'
      ? 'focus:border-fuchsia-500/50 focus:ring-fuchsia-500/20'
      : currentTheme.id === 'sunset'
      ? 'focus:border-rose-500/50 focus:ring-rose-500/20'
      : currentTheme.id === 'oceanic'
      ? 'focus:border-sky-500/50 focus:ring-sky-500/20'
      : currentTheme.id === 'nordic'
      ? 'focus:border-slate-500/50 focus:ring-slate-500/20'
      : 'focus:border-emerald-500/50 focus:ring-emerald-500/20';

  return (
    <div
      id="task-form-card"
      className={`relative rounded-3xl border backdrop-blur-xl p-6 transition-all duration-300 shadow-xl ${
        isDark
          ? `bg-white/5 border-[rgba(255,255,255,0.08)] ${currentTheme.borderHoverDark}`
          : `bg-white border-slate-200/80 ${currentTheme.borderHoverLight}`
      }`}
    >
      <div className="flex items-center justify-between mb-5">
        <h3 id="form-heading" className={`text-lg font-bold flex items-center gap-2 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
          {initialTask ? (
            <>
              <Edit3 className={`w-5 h-5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
              <span>Edit Existing Task</span>
            </>
          ) : (
            <>
              <PlusCircle className={`w-5 h-5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
              <span>Create New Task</span>
            </>
          )}
        </h3>
        {initialTask && onCancelEdit && (
          <button
            id="cancel-edit-btn"
            type="button"
            onClick={onCancelEdit}
            className={`p-1.5 rounded-lg border transition-colors ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
            title="Cancel editing"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <form id="task-submission-form" onSubmit={handleSubmit} className="space-y-4">
        {/* Task Title */}
        <div className="space-y-1.5">
          <label id="title-label" className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <Type className={`w-3.5 h-3.5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
            <span>
              Task Title <span className={`${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`}>*</span>
            </span>
          </label>
          <input
            id="task-title-input"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Prepare Q3 roadmap presentation..."
            className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all duration-300 focus:outline-none focus:ring-2 ${
              isDark
                ? `bg-slate-950/40 border-slate-800 text-slate-100 placeholder-slate-500 ${themedFocusClassDark}`
                : `bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 ${themedFocusClassLight}`
            }`}
          />
        </div>

        {/* Task Description */}
        <div className="space-y-1.5">
          <label id="desc-label" className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <Edit3 className={`w-3.5 h-3.5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
            <span>Description / Overview</span>
          </label>
          <textarea
            id="task-desc-input"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add relevant notes, key objectives, or bullet points..."
            className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all duration-300 focus:outline-none focus:ring-2 resize-none ${
              isDark
                ? `bg-slate-950/40 border-slate-800 text-slate-100 placeholder-slate-500 ${themedFocusClassDark}`
                : `bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 ${themedFocusClassLight}`
            }`}
          />
        </div>

        {/* Priority & Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Priority */}
          <div className="space-y-2">
            <label className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <AlertTriangle className={`w-3.5 h-3.5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
              <span>Priority Level</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['low', 'medium', 'high'] as TaskPriority[]).map((p) => {
                const priorityStyles = {
                  low: { activeClass: isDark ? `${currentTheme.badgeDark}` : `${currentTheme.badgeLight}`, badge: 'bg-emerald-500' },
                  medium: { activeClass: 'bg-amber-500/20 border-amber-500 text-amber-400', badge: 'bg-amber-500' },
                  high: { activeClass: 'bg-rose-500/20 border-rose-500 text-rose-400', badge: 'bg-rose-500' },
                };
                const isSelected = priority === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`py-2 px-1.5 rounded-xl border text-xs font-semibold capitalize transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? priorityStyles[p].activeClass + ' scale-[1.02] shadow-sm'
                        : isDark
                        ? 'bg-slate-950/25 border-slate-800 text-slate-400 hover:text-slate-300'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${priorityStyles[p].badge}`} />
                    <span>{p}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <Layers className={`w-3.5 h-3.5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
              <span>Category</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TaskCategory)}
              className={`w-full px-3 py-2 rounded-xl border text-xs font-semibold transition-all duration-300 focus:outline-none ${
                isDark ? 'bg-slate-950/60 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <option value="personal">Personal 👤</option>
              <option value="work">Work 💼</option>
              <option value="study">Study 📚</option>
              <option value="health">Health & Fitness 🏃</option>
              <option value="finance">Finance & Budget 💳</option>
            </select>
          </div>
        </div>

        {/* Due Date & Estimated Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <Calendar className={`w-3.5 h-3.5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
              <span>Due Date</span>
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs transition-all duration-300 focus:outline-none ${
                isDark ? 'bg-slate-950/40 border-slate-800 text-slate-100 [color-scheme:dark]' : 'bg-slate-50 border-slate-200 text-slate-800 [color-scheme:light]'
              }`}
            />
          </div>

          <div className="space-y-1.5">
            <label className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <Hourglass className={`w-3.5 h-3.5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
              <span>Estimated Duration</span>
            </label>
            <select
              value={estimatedTime}
              onChange={(e) => setEstimatedTime(e.target.value)}
              className={`w-full px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-300 focus:outline-none ${
                isDark ? 'bg-slate-950/40 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <option value="15m">15 minutes</option>
              <option value="30m">30 minutes</option>
              <option value="45m">45 minutes</option>
              <option value="1h">1 hour</option>
              <option value="2h">2 hours</option>
              <option value="3h+">3+ hours</option>
            </select>
          </div>
        </div>

        {/* Toggle Advanced Fields */}
        <div>
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`text-xs font-bold transition-colors flex items-center gap-1 ${
              isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-800'
            }`}
          >
            <span>{showAdvanced ? '− Hide Reminder, Notes & Attachments' : '+ Add Reminder, Notes & Attachments'}</span>
          </button>
        </div>

        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-4 pt-2 border-t border-dashed border-slate-700/20 dark:border-white/10 overflow-hidden"
            >
              {/* Reminder Time */}
              <div className="space-y-1.5">
                <label className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  <Bell className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Reminder Alert</span>
                </label>
                <input
                  type="time"
                  value={reminder}
                  onChange={(e) => setReminder(e.target.value)}
                  className={`w-full px-4 py-2 rounded-xl border text-xs ${
                    isDark ? 'bg-slate-950/40 border-slate-800 text-slate-100 [color-scheme:dark]' : 'bg-slate-50 border-slate-200 text-slate-800 [color-scheme:light]'
                  }`}
                />
              </div>

              {/* Detailed Notes */}
              <div className="space-y-1.5">
                <label className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Sub-Notes & Links</span>
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional contextual reference notes..."
                  className={`w-full px-4 py-2 rounded-xl border text-xs ${
                    isDark ? 'bg-slate-950/40 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              {/* File Attachments */}
              <div className="space-y-1.5">
                <label className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  <Paperclip className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Attachments (Images/PDF)</span>
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*,.pdf"
                  onChange={handleFileUpload}
                  className={`w-full text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-emerald-500/10 file:text-emerald-400 hover:file:bg-emerald-500/20 cursor-pointer`}
                />

                {attachments.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {attachments.map((att) => (
                      <div key={att.id} className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-800/60 border border-white/10 text-[11px] text-slate-200">
                        <span>{att.name}</span>
                        <button type="button" onClick={() => removeAttachment(att.id)} className="text-rose-400 hover:text-rose-300 font-bold ml-1">
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit Button */}
        <div className="pt-2">
          <motion.button
            id="submit-task-btn"
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-3.5 px-4 rounded-xl bg-gradient-to-r ${currentTheme.progressGradient} text-white font-extrabold text-sm transition-all duration-300 shadow-lg ${currentTheme.progressGlow} cursor-pointer text-center`}
          >
            {initialTask ? 'Update Task' : 'Add Task to Schedule'}
          </motion.button>
        </div>
      </form>
    </div>
  );
}
