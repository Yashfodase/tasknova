/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw, Bell, Sparkles, CheckCircle2, Volume2, VolumeX } from 'lucide-react';
import { Task } from '../types';
import { ThemeAccent, THEMES } from '../themes';

interface PomodoroTimerProps {
  tasks: Task[];
  isDark: boolean;
  currentThemeId?: ThemeAccent;
  addToast?: (msg: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
}

type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

const MODE_TIMES: Record<TimerMode, number> = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export default function PomodoroTimer({ tasks, isDark, currentThemeId, addToast }: PomodoroTimerProps) {
  const currentTheme = THEMES[currentThemeId || 'emerald'] || THEMES.emerald;
  const [mode, setMode] = useState<TimerMode>('focus');
  const [timeLeft, setTimeLeft] = useState<number>(MODE_TIMES.focus);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [sessionsCompleted, setSessionsCompleted] = useState<number>(() => {
    const saved = localStorage.getItem('tasknova_pomo_count');
    return saved ? parseInt(saved, 10) : 0;
  });

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Request notification permission on load
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasknova_pomo_count', sessionsCompleted.toString());
  }, [sessionsCompleted]);

  // Handle countdown interval
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, mode]);

  const playChime = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(1046.5, audioCtx.currentTime + 0.4); // C6
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.warn('Audio playback error:', e);
    }
  };

  const sendNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body, icon: '/favicon.ico' });
    }
  };

  const handleSessionComplete = () => {
    setIsRunning(false);
    playChime();

    if (mode === 'focus') {
      setSessionsCompleted((prev) => prev + 1);
      if (addToast) addToast('🎉 Focus session completed! Great job! Take a short break.', 'success');
      sendNotification('TaskNova Focus Complete!', 'Focus session finished! Time for a break.');
      setMode('shortBreak');
      setTimeLeft(MODE_TIMES.shortBreak);
    } else {
      if (addToast) addToast('Break ended! Ready to focus again?', 'info');
      sendNotification('TaskNova Break Ended', 'Break time is over. Time to get back in the zone!');
      setMode('focus');
      setTimeLeft(MODE_TIMES.focus);
    }
  };

  const handleModeChange = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(MODE_TIMES[newMode]);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(MODE_TIMES[mode]);
  };

  const toggleTimer = () => {
    setIsRunning((prev) => !prev);
  };

  // Format MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalDuration = MODE_TIMES[mode];
  const progressPercent = ((totalDuration - timeLeft) / totalDuration) * 100;
  const strokeDashoffset = 440 - (440 * progressPercent) / 100;

  const selectedTask = tasks.find((t) => t.id === selectedTaskId);

  return (
    <div
      className={`rounded-3xl border backdrop-blur-xl p-8 transition-all duration-300 shadow-2xl relative overflow-hidden max-w-2xl mx-auto ${
        isDark ? 'bg-slate-950/80 border-white/10 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
      }`}
    >
      {/* Background Glow */}
      <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[90px] pointer-events-none ${currentTheme.ambientGlows.color1}`} />

      {/* Title Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5" /> Deep Focus Mode
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Pomodoro Timer</h2>
        </div>

        <button
          type="button"
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`p-2.5 rounded-2xl border transition-colors ${
            isDark ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
          }`}
          title={soundEnabled ? 'Mute Chime' : 'Unmute Chime'}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5 text-emerald-400" /> : <VolumeX className="w-5 h-5 text-slate-500" />}
        </button>
      </div>

      {/* Mode Switches */}
      <div className="grid grid-cols-3 gap-2 mb-8 bg-slate-900/40 p-1.5 rounded-2xl border border-white/5">
        {(['focus', 'shortBreak', 'longBreak'] as TimerMode[]).map((m) => {
          const labels: Record<TimerMode, string> = {
            focus: 'Focus (25m)',
            shortBreak: 'Short Break (5m)',
            longBreak: 'Long Break (15m)',
          };
          const isActive = mode === m;
          return (
            <button
              key={m}
              onClick={() => handleModeChange(m)}
              className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                isActive
                  ? `bg-gradient-to-r ${currentTheme.progressGradient} text-white shadow-lg`
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {labels[m]}
            </button>
          );
        })}
      </div>

      {/* Task Selector */}
      <div className="mb-8">
        <label className="text-xs font-semibold text-slate-400 mb-1.5 block">Select Task to Work On:</label>
        <select
          value={selectedTaskId}
          onChange={(e) => setSelectedTaskId(e.target.value)}
          className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold ${
            isDark ? 'bg-slate-900/60 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        >
          <option value="">-- Freestyle Deep Focus (No specific task) --</option>
          {tasks
            .filter((t) => !t.completed)
            .map((t) => (
              <option key={t.id} value={t.id}>
                [{t.category.toUpperCase()}] {t.title}
              </option>
            ))}
        </select>
        {selectedTask && (
          <p className="text-xs text-emerald-400 font-medium mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Focusing on: <span className="font-bold">{selectedTask.title}</span>
          </p>
        )}
      </div>

      {/* Timer Circular Display */}
      <div className="flex flex-col items-center justify-center my-6 relative">
        <motion.div
          animate={isRunning ? { scale: [1, 1.02, 1] } : { scale: 1 }}
          transition={isRunning ? { repeat: Infinity, duration: 2, ease: 'easeInOut' } : {}}
          className="relative"
        >
          <svg className="w-64 h-64 transform -rotate-90">
            <circle cx="128" cy="128" r="105" className="stroke-slate-800/40" strokeWidth="12" fill="transparent" />
            <circle
              cx="128"
              cy="128"
              r="105"
              className="stroke-emerald-500 transition-all duration-1000 ease-linear"
              strokeWidth="12"
              strokeDasharray="660"
              strokeDashoffset={660 - (660 * progressPercent) / 100}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <motion.span
              key={timeLeft}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-5xl font-black tracking-tighter font-mono"
            >
              {formatTime(timeLeft)}
            </motion.span>
            <span className="text-xs font-extrabold tracking-widest uppercase text-slate-400 mt-2">
              {isRunning ? 'Session Active' : 'Paused'}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={toggleTimer}
          className={`px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all duration-300 shadow-xl flex items-center gap-2 cursor-pointer bg-gradient-to-r ${currentTheme.progressGradient} text-white`}
        >
          {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
          <span>{isRunning ? 'Pause' : 'Start Focus'}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleReset}
          className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
            isDark ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700'
          }`}
          title="Reset Timer"
        >
          <RotateCcw className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Stats Counter */}
      <div className="mt-8 pt-6 border-t border-dashed border-slate-700/20 dark:border-white/10 flex items-center justify-between text-xs text-slate-400">
        <span>Completed Focus Sessions Today:</span>
        <span className="font-bold text-emerald-400 text-sm">{sessionsCompleted} sessions ({(sessionsCompleted * 25)} mins)</span>
      </div>
    </div>
  );
}
