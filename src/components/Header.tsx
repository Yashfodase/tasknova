/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, 
  Moon, 
  Zap, 
  Palette, 
  Check, 
  Sparkles, 
  CheckSquare, 
  Rocket, 
  Target, 
  Crown, 
  Star, 
  Smile, 
  Heart,
  User as UserIcon,
  LogOut,
  MapPin,
  ChevronDown,
  LayoutDashboard,
  Calendar as CalendarIcon,
  Timer,
  BarChart2,
  UserCheck
} from 'lucide-react';
import { ThemeAccent, THEMES } from '../themes';
import { UserProfile, AppTab } from '../types';

const LOGO_ICONS = {
  zap: Zap,
  sparkles: Sparkles,
  checkSquare: CheckSquare,
  rocket: Rocket,
  target: Target,
  crown: Crown,
  star: Star,
  smile: Smile,
  heart: Heart
};

type LogoIconId = keyof typeof LOGO_ICONS;

const ICON_LIST: { id: LogoIconId; label: string; emoji: string }[] = [
  { id: 'zap', label: 'Lightning', emoji: '⚡' },
  { id: 'sparkles', label: 'Sparkles', emoji: '✨' },
  { id: 'checkSquare', label: 'Checklist', emoji: '☑' },
  { id: 'rocket', label: 'Launch', emoji: '🚀' },
  { id: 'target', label: 'Focus', emoji: '🎯' },
  { id: 'crown', label: 'Victory', emoji: '👑' },
  { id: 'star', label: 'Star', emoji: '⭐' },
  { id: 'smile', label: 'Joy', emoji: '😊' },
  { id: 'heart', label: 'Heart', emoji: '💖' }
];

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  currentThemeId: ThemeAccent;
  onSelectThemeAccent: (accent: ThemeAccent) => void;
  user: UserProfile | null;
  onLogout: () => void;
  onTriggerLogin: () => void;
  currentView?: 'home' | 'login';
  onNavigateView?: (view: 'home' | 'login') => void;
  activeTab?: AppTab;
  onTabChange?: (tab: AppTab) => void;
}

export default function Header({ 
  isDark, 
  onToggleTheme, 
  currentThemeId, 
  onSelectThemeAccent,
  user,
  onLogout,
  onTriggerLogin,
  currentView = 'home',
  onNavigateView,
  activeTab = 'dashboard',
  onTabChange
}: HeaderProps) {
  const [formattedDate, setFormattedDate] = useState('');
  const [timeStr, setTimeStr] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [logoIconId, setLogoIconId] = useState<LogoIconId>(() => {
    const saved = localStorage.getItem('tasknova_logo_icon');
    return (saved as LogoIconId) || 'zap';
  });
  const [isIconDropdownOpen, setIsIconDropdownOpen] = useState(false);

  const LogoIconComponent = LOGO_ICONS[logoIconId] || Zap;

  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const dateOptions: Intl.DateTimeFormatOptions = { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      };
      setFormattedDate(now.toLocaleDateString('en-US', dateOptions));
      setTimeStr(now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }));
    };
    
    updateDateTime();
    const interval = setInterval(updateDateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const navTabs: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { id: 'calendar', label: 'Calendar', icon: <CalendarIcon className="w-3.5 h-3.5" /> },
    { id: 'pomodoro', label: 'Pomodoro', icon: <Timer className="w-3.5 h-3.5" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart2 className="w-3.5 h-3.5" /> },
    { id: 'profile', label: 'Profile', icon: <UserCheck className="w-3.5 h-3.5" /> },
  ];

  return (
    <header 
      id="app-header" 
      className={`w-full backdrop-blur-md border-b transition-colors duration-300 py-3 px-4 md:px-8 flex flex-col gap-2.5 sticky top-0 z-30 ${
        isDark 
          ? 'bg-slate-950/85 border-white/10 text-slate-100 shadow-[0_4px_30px_rgba(0,0,0,0.2)]' 
          : 'bg-white/85 border-slate-200 text-slate-800 shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3 relative">
          <div className="relative group">
            <motion.button 
              id="logo-icon-change-trigger"
              onClick={() => setIsIconDropdownOpen(!isIconDropdownOpen)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className={`p-2 rounded-xl bg-gradient-to-tr ${currentTheme.logoBg} text-white shadow-lg flex items-center justify-center cursor-pointer relative`}
              title="Click to change logo icon"
            >
              <LogoIconComponent className="w-5.5 h-5.5 text-white" />
            </motion.button>

            <AnimatePresence>
              {isIconDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsIconDropdownOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={`absolute left-0 mt-3 w-64 rounded-2xl border p-3.5 shadow-2xl z-50 ${
                      isDark ? 'bg-slate-950 border-white/10 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    <h4 className="text-[11px] font-extrabold uppercase text-slate-400 mb-2">Workspace Icon</h4>
                    <div className="grid grid-cols-3 gap-1.5">
                      {ICON_LIST.map((item) => {
                        const ItemIcon = LOGO_ICONS[item.id];
                        return (
                          <motion.button
                            key={item.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                              setLogoIconId(item.id);
                              localStorage.setItem('tasknova_logo_icon', item.id);
                              setIsIconDropdownOpen(false);
                            }}
                            className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center text-[10px] font-bold cursor-pointer ${
                              item.id === logoIconId ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'border-transparent hover:bg-slate-800/40'
                            }`}
                          >
                            <ItemIcon className="w-4 h-4 mb-1" />
                            <span>{item.label}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
          
          <div>
            <h1 id="app-title" className={`text-xl font-black tracking-tight bg-gradient-to-r ${currentTheme.titleGradient} bg-clip-text text-transparent`}>
              TaskNova
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider hidden sm:block">Productivity Workspace</p>
          </div>
        </div>

        {/* Desktop Tab Navigation Controls with Active Indicator */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-slate-900/50 border border-white/10 relative">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (onTabChange) onTabChange(tab.id);
                  if (currentView !== 'home' && onNavigateView) onNavigateView('home');
                }}
                className={`relative flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer z-10 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r ${currentTheme.progressGradient} ${currentTheme.progressGlow} shadow-md`}
                    transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {tab.icon}
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-3">
          {/* User Profile / Login */}
          {user ? (
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                {user.photoURL || user.avatarUrl ? (
                  <img src={user.photoURL || user.avatarUrl} alt={user.name} className="w-6 h-6 rounded-full object-cover" />
                ) : (
                  <span className="text-sm">{user.countryFlag}</span>
                )}
                <span className="text-xs font-bold max-w-[80px] truncate">{user.name}</span>
              </motion.button>

              <AnimatePresence>
                {isProfileDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className={`absolute right-0 mt-2 w-56 rounded-2xl border p-3 z-50 shadow-2xl ${
                        isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                      }`}
                    >
                      <p className="text-xs font-bold px-2 py-1 text-slate-300 truncate">{user.name}</p>
                      <p className="text-[10px] text-slate-400 px-2 pb-2 truncate">{user.email}</p>
                      <motion.button
                        whileHover={{ x: 2 }}
                        onClick={() => {
                          onLogout();
                          setIsProfileDropdownOpen(false);
                        }}
                        className="w-full text-left px-2 py-1.5 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign Out
                      </motion.button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onTriggerLogin}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-extrabold hover:bg-emerald-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              <UserIcon className="w-3.5 h-3.5" /> Log In
            </motion.button>
          )}

          {/* Theme Mode Toggle with Animated Rotation */}
          <motion.button
            whileHover={{ scale: 1.08, rotate: 15 }}
            whileTap={{ scale: 0.92, rotate: -30 }}
            onClick={onToggleTheme}
            className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-amber-400 hover:bg-white/10 transition-colors cursor-pointer"
            title="Toggle theme mode"
          >
            <motion.div
              key={isDark ? 'dark' : 'light'}
              initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Nav Tabs Scrollable Row */}
      <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-t border-dashed border-white/10 pt-2">
        {navTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                if (onTabChange) onTabChange(tab.id);
                if (currentView !== 'home' && onNavigateView) onNavigateView('home');
              }}
              className={`relative flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap ${
                isActive ? 'bg-emerald-500 text-white' : 'text-slate-400 bg-slate-900/40'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}

