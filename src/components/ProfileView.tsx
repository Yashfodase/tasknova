/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  User,
  Mail,
  Shield,
  Moon,
  Sun,
  Palette,
  Download,
  Trash2,
  LogOut,
  CloudCheck,
  Globe,
  Lock,
} from 'lucide-react';
import { UserProfile, Task } from '../types';
import { ThemeAccent, THEMES } from '../themes';

interface ProfileViewProps {
  user: UserProfile | null;
  tasks: Task[];
  isDark: boolean;
  onToggleTheme: () => void;
  currentThemeId: ThemeAccent;
  onSelectThemeAccent: (accent: ThemeAccent) => void;
  onLogout: () => void;
  onTriggerLogin: () => void;
  onClearCompletedTasks: () => void;
  addToast?: (msg: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
}

export default function ProfileView({
  user,
  tasks,
  isDark,
  onToggleTheme,
  currentThemeId,
  onSelectThemeAccent,
  onLogout,
  onTriggerLogin,
  onClearCompletedTasks,
  addToast,
}: ProfileViewProps) {
  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;

  const exportData = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(tasks, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `tasknova_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    if (addToast) addToast('JSON task backup exported successfully!', 'success');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* User Card */}
      <div className={`rounded-3xl border backdrop-blur-xl p-8 transition-all duration-300 shadow-xl ${
        isDark ? 'bg-slate-950/80 border-white/10 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            {user?.photoURL || user?.avatarUrl ? (
              <img
                src={user.photoURL || user.avatarUrl}
                alt={user.name}
                className="w-24 h-24 rounded-3xl object-cover ring-4 ring-emerald-500/30"
              />
            ) : (
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-emerald-500 to-sky-500 flex items-center justify-center text-white text-3xl font-black">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 p-1.5 rounded-xl bg-emerald-500 text-white" title="Firebase Authenticated">
              <CloudCheck className="w-4 h-4" />
            </div>
          </div>

          <div className="text-center sm:text-left flex-grow">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
              <h2 className="text-2xl font-black">{user?.name || 'Guest User'}</h2>
              <span className="text-sm">{user?.countryFlag || '🌐'}</span>
            </div>

            <p className="text-xs text-slate-400 font-medium flex items-center justify-center sm:justify-start gap-1.5">
              <Mail className="w-3.5 h-3.5" /> {user?.email || 'guest@tasknova.app'}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {user?.uid ? 'Firebase Account' : 'Guest Local Session'}
              </span>
              {user?.country && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  Location: {user.country}
                </span>
              )}
            </div>
          </div>

          <div>
            {user ? (
              <button
                onClick={onLogout}
                className="px-5 py-2.5 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-bold hover:bg-rose-500/20 transition-colors flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" /> Log Out
              </button>
            ) : (
              <button
                onClick={onTriggerLogin}
                className={`px-5 py-2.5 rounded-2xl bg-gradient-to-r ${currentTheme.progressGradient} text-white text-xs font-bold shadow-lg hover:scale-105 transition-all`}
              >
                Sign In / Authenticate
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Theme Preferences */}
      <div className={`rounded-3xl border backdrop-blur-xl p-8 transition-all duration-300 shadow-xl ${
        isDark ? 'bg-slate-950/80 border-white/10 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        <h3 className="text-lg font-extrabold flex items-center gap-2 mb-6">
          <Palette className="w-5 h-5 text-indigo-400" />
          <span>Appearance & Theme Vibe</span>
        </h3>

        <div className="space-y-6">
          {/* Dark/Light Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl border border-white/5 bg-slate-900/30">
            <div className="flex items-center gap-3">
              {isDark ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
              <div>
                <p className="text-sm font-bold">{isDark ? 'Dark Theme' : 'Light Theme'}</p>
                <p className="text-xs text-slate-400">Toggle dark mode visual UI canvas</p>
              </div>
            </div>

            <button
              onClick={onToggleTheme}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                isDark ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-slate-100 text-slate-800 border-slate-200'
              }`}
            >
              Switch Mode
            </button>
          </div>

          {/* Theme Accent Selection */}
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Accent Theme Vibe</label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {(Object.keys(THEMES) as ThemeAccent[]).map((acc) => {
                const t = THEMES[acc];
                const isSelected = currentThemeId === acc;
                return (
                  <button
                    key={acc}
                    onClick={() => onSelectThemeAccent(acc)}
                    className={`p-3 rounded-2xl border text-xs font-bold transition-all flex flex-col items-center gap-2 ${
                      isSelected
                        ? 'border-emerald-500 ring-2 ring-emerald-500/30 bg-emerald-500/10'
                        : 'border-slate-800 hover:bg-slate-800/40'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full bg-gradient-to-r ${t.progressGradient}`} />
                    <span>{t.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Account Settings & Data Backup */}
      <div className={`rounded-3xl border backdrop-blur-xl p-8 transition-all duration-300 shadow-xl ${
        isDark ? 'bg-slate-950/80 border-white/10 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        <h3 className="text-lg font-extrabold flex items-center gap-2 mb-6">
          <Shield className="w-5 h-5 text-emerald-400" />
          <span>Data Storage & Account Management</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={exportData}
            className="p-5 rounded-2xl border border-white/5 bg-slate-900/30 hover:bg-slate-800/40 text-left transition-colors flex items-start justify-between"
          >
            <div>
              <p className="text-sm font-bold flex items-center gap-2">
                <Download className="w-4 h-4 text-emerald-400" /> Export Backup
              </p>
              <p className="text-xs text-slate-400 mt-1">Download JSON backup of all tasks</p>
            </div>
          </button>

          <button
            onClick={onClearCompletedTasks}
            className="p-5 rounded-2xl border border-white/5 bg-slate-900/30 hover:bg-slate-800/40 text-left transition-colors flex items-start justify-between"
          >
            <div>
              <p className="text-sm font-bold text-rose-400 flex items-center gap-2">
                <Trash2 className="w-4 h-4" /> Clear Completed Tasks
              </p>
              <p className="text-xs text-slate-400 mt-1">Permanently remove finished items</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
