/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trash2,
  Edit2,
  CheckCircle,
  Calendar,
  Briefcase,
  User,
  BookOpen,
  Clock,
  AlertCircle,
  Target,
  FileText,
  Paperclip,
  HeartPulse,
  DollarSign,
  ChevronDown,
  ChevronUp,
  Bell,
  Hourglass,
  ExternalLink,
} from 'lucide-react';
import { Task } from '../types';
import { ThemeAccent, THEMES } from '../themes';

export interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStartFocus?: (task: Task) => void;
  isDark: boolean;
  currentThemeId?: ThemeAccent;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
  onStartFocus,
  isDark,
  currentThemeId,
}) => {
  const [showNotes, setShowNotes] = useState(false);
  const [showImageModal, setShowImageModal] = useState<string | null>(null);

  const currentTheme = THEMES[currentThemeId || 'emerald'] || THEMES.emerald;

  // Priority color schemes
  const priorityStyles = {
    low: {
      badgeBg: isDark ? `${currentTheme.badgeDark}` : `${currentTheme.badgeLight}`,
      dot: `${currentTheme.id === 'nordic' ? 'bg-slate-400' : 'bg-emerald-500'}`,
    },
    medium: {
      badgeBg: isDark ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-amber-50 text-amber-700 border-amber-200',
      dot: 'bg-amber-500',
    },
    high: {
      badgeBg: isDark ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-rose-50 text-rose-700 border-rose-200',
      dot: 'bg-rose-500',
    },
  };

  // Category icons & styles
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'work':
        return {
          icon: <Briefcase className="w-3.5 h-3.5 mr-1" />,
          styles: isDark ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' : 'bg-sky-50 text-sky-700 border-sky-200',
        };
      case 'study':
        return {
          icon: <BookOpen className="w-3.5 h-3.5 mr-1" />,
          styles: isDark ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' : 'bg-pink-50 text-pink-700 border-pink-200',
        };
      case 'health':
        return {
          icon: <HeartPulse className="w-3.5 h-3.5 mr-1" />,
          styles: isDark ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-emerald-50 text-emerald-700 border-emerald-200',
        };
      case 'finance':
        return {
          icon: <DollarSign className="w-3.5 h-3.5 mr-1" />,
          styles: isDark ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-amber-50 text-amber-700 border-amber-200',
        };
      default:
        return {
          icon: <User className="w-3.5 h-3.5 mr-1" />,
          styles: isDark ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-indigo-50 text-indigo-700 border-indigo-200',
        };
    }
  };

  const catConfig = getCategoryBadge(task.category);

  // Format Date for display
  const formatTaskDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Due Date status
  const getDueDateStatus = (dateStr?: string) => {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dateStr);
    due.setHours(0, 0, 0, 0);

    if (due < today) {
      return { text: 'Overdue', color: 'text-rose-500 font-semibold' };
    } else if (due.getTime() === today.getTime()) {
      return { text: 'Due today', color: 'text-amber-500 font-semibold' };
    }
    return { text: formatTaskDate(dateStr), color: isDark ? 'text-slate-400' : 'text-slate-500' };
  };

  const dueStatus = getDueDateStatus(task.dueDate);

  return (
    <motion.div
      id={`task-card-${task.id}`}
      layout
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, y: -16, transition: { duration: 0.2 } }}
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={`relative rounded-3xl border backdrop-blur-xl p-5 transition-all duration-300 ${
        task.completed
          ? isDark
            ? 'bg-slate-950/20 border-white/5 opacity-50'
            : 'bg-slate-50/60 border-slate-200/50 opacity-70'
          : isDark
          ? `bg-white/5 border-[rgba(255,255,255,0.08)] ${currentTheme.borderHoverDark}`
          : `bg-white border-slate-200 ${currentTheme.borderHoverLight}`
      } shadow-md hover:shadow-xl`}
    >
      <div className="flex gap-4 items-start justify-between">
        {/* Checkbox */}
        <motion.button
          id={`toggle-complete-btn-${task.id}`}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          onClick={() => onToggleComplete(task.id)}
          className={`flex-shrink-0 w-6 h-6 mt-0.5 rounded-full border transition-all duration-300 flex items-center justify-center cursor-pointer ${
            task.completed
              ? `bg-gradient-to-r ${currentTheme.progressGradient} border-transparent text-white ring-2 ring-emerald-500/10`
              : isDark
              ? `border-slate-700 ${currentTheme.borderHoverDark} hover:bg-slate-800/30`
              : `border-slate-300 ${currentTheme.borderHoverLight} hover:bg-slate-50`
          }`}
          aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {task.completed && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500 }}>
              <CheckCircle className="w-4 h-4 text-white stroke-[3px]" />
            </motion.div>
          )}
        </motion.button>

        {/* Content */}
        <div className="flex-grow min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            {/* Category Tag */}
            <span
              id={`cat-badge-${task.id}`}
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide border uppercase ${catConfig.styles}`}
            >
              {catConfig.icon}
              {task.category}
            </span>

            {/* Priority Tag */}
            <span
              id={`priority-badge-${task.id}`}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase border ${
                priorityStyles[task.priority].badgeBg
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${priorityStyles[task.priority].dot}`} />
              {task.priority} Priority
            </span>

            {/* Estimated Time Badge */}
            {task.estimatedTime && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20">
                <Hourglass className="w-3 h-3" />
                {task.estimatedTime}
              </span>
            )}

            {/* Reminder Badge */}
            {task.reminder && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Bell className="w-3 h-3" />
                {task.reminder}
              </span>
            )}
          </div>

          <h4
            id={`task-title-text-${task.id}`}
            className={`text-base font-semibold leading-tight break-words transition-all duration-300 ${
              task.completed
                ? 'line-through text-slate-500'
                : isDark
                ? `text-slate-100 hover:${currentTheme.textAccentLightOnDark}`
                : `text-slate-800 hover:${currentTheme.textAccent}`
            }`}
          >
            {task.title}
          </h4>

          {task.description && (
            <p
              id={`task-desc-text-${task.id}`}
              className={`text-xs mt-1.5 leading-normal break-words whitespace-pre-wrap ${
                task.completed ? 'text-slate-600 line-through' : isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Notes Accordion Trigger */}
          {task.notes && (
            <div className="mt-2">
              <button
                type="button"
                onClick={() => setShowNotes(!showNotes)}
                className={`inline-flex items-center gap-1 text-[11px] font-semibold transition-colors ${
                  isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-800'
                }`}
              >
                <FileText className="w-3 h-3" />
                <span>{showNotes ? 'Hide Additional Notes' : 'View Notes'}</span>
                {showNotes ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>

              <AnimatePresence>
                {showNotes && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`mt-2 p-3 rounded-2xl border text-xs leading-relaxed ${
                      isDark ? 'bg-slate-900/60 border-white/10 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {task.notes}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Attachments Preview */}
          {task.attachments && task.attachments.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {task.attachments.map((att) => (
                <div
                  key={att.id}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-medium ${
                    isDark ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  <Paperclip className="w-3 h-3 text-emerald-400" />
                  <span className="truncate max-w-[120px]">{att.name}</span>
                  {att.type === 'image' && att.url && (
                    <button
                      type="button"
                      onClick={() => setShowImageModal(att.url)}
                      className="text-xs text-indigo-400 hover:underline ml-1"
                    >
                      View
                    </button>
                  )}
                  {att.type === 'pdf' && att.url && (
                    <a
                      href={att.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-indigo-400 hover:underline flex items-center gap-0.5"
                    >
                      Open <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Creation / Due Date Footer */}
          <div className="mt-3.5 flex flex-wrap items-center gap-3.5 text-[11px] font-medium text-slate-500">
            <div id={`creation-date-${task.id}`} className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-500/70" />
              <span>Created {formatTaskDate(task.createdAt)}</span>
            </div>

            {dueStatus && (
              <div id={`due-status-${task.id}`} className="flex items-center gap-1 border-l border-slate-700/10 pl-3.5 dark:border-slate-200/10">
                <Calendar className={`w-3.5 h-3.5 ${isDark ? currentTheme.textAccentLightOnDark : currentTheme.textAccent}`} />
                <span className={dueStatus.color}>{dueStatus.text}</span>
                {dueStatus.text.includes('Overdue') && <AlertCircle className="w-3 h-3 text-rose-500 animate-pulse" />}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div id={`actions-${task.id}`} className="flex items-center gap-1.5 ml-2 flex-shrink-0">
          {!task.completed && (
            <>
              {onStartFocus && (
                <motion.button
                  id={`focus-btn-${task.id}`}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.88 }}
                  onClick={() => onStartFocus(task)}
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/20'
                      : 'bg-white border-slate-200 text-amber-600 hover:bg-amber-50 hover:border-amber-200'
                  }`}
                  title="Start Focus Session"
                >
                  <Target className="w-3.5 h-3.5 animate-pulse" />
                </motion.button>
              )}
              <motion.button
                id={`edit-btn-${task.id}`}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.88 }}
                onClick={() => onEdit(task)}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isDark
                    ? `bg-slate-900 border-slate-800 text-slate-400 hover:${currentTheme.textAccentLightOnDark} ${currentTheme.borderHoverDark}`
                    : `bg-white border-slate-200 text-slate-500 hover:${currentTheme.textAccent} ${currentTheme.borderHoverLight}`
                }`}
                title="Edit task"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </motion.button>
            </>
          )}

          <motion.button
            id={`delete-btn-${task.id}`}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            onClick={() => onDelete(task.id)}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30'
                : 'bg-white border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200'
            }`}
            title="Delete task"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>

      {/* Image Preview Modal */}
      {showImageModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-md"
          onClick={() => setShowImageModal(null)}
        >
          <div className="relative max-w-2xl max-h-[80vh] overflow-hidden rounded-3xl border border-white/20">
            <img src={showImageModal} alt="Attachment Preview" className="w-full h-auto max-h-[75vh] object-contain" />
            <button
              onClick={() => setShowImageModal(null)}
              className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-slate-900/90 text-white font-bold text-xs"
            >
              Close ✕
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default TaskCard;
