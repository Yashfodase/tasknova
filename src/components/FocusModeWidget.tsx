import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, X, CheckCircle, Volume2, VolumeX, Sparkles, AlertCircle, Focus, Headphones } from 'lucide-react';
import { Task } from '../types';
import { THEMES, ThemeAccent } from '../themes';

interface FocusModeProps {
  task: Task;
  isDark: boolean;
  currentThemeId: ThemeAccent;
  onClose: () => void;
  onCompleteTask: (id: string) => void;
  addToast: (text: string, type: 'success' | 'error' | 'info' | 'warning') => void;
}

// Custom simple ambient synthesizer using the browser's Web Audio API
class FocusSoundSynthesizer {
  private ctx: AudioContext | null = null;
  private source: any = null;
  private gainNode: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private isRunning: boolean = false;

  start(type: 'binaural' | 'rain' | 'space') {
    if (this.isRunning) this.stop();

    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const ctx = this.ctx;
      this.gainNode = ctx.createGain();
      this.gainNode.gain.setValueAtTime(0, ctx.currentTime);

      if (type === 'space') {
        // Deep space cosmic rumble (Combined low frequency sine waves)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        this.filterNode = ctx.createBiquadFilter();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(70, ctx.currentTime); // Deep hum

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(70.5, ctx.currentTime); // Very slow beat frequency (0.5Hz difference)

        this.filterNode.type = 'lowpass';
        this.filterNode.frequency.setValueAtTime(150, ctx.currentTime);

        osc1.connect(this.filterNode);
        osc2.connect(this.filterNode);
        this.filterNode.connect(this.gainNode);

        osc1.start();
        osc2.start();
        this.source = osc1; // Hold reference to stop later
        
        // Custom hack to keep tracking of second oscillator to turn off
        const oldStop = this.source.stop.bind(this.source);
        this.source.stop = (time) => {
          try { osc1.stop(time); } catch (e) {}
          try { osc2.stop(time); } catch (e) {}
          if (oldStop) oldStop(time);
        };
      } else if (type === 'rain') {
        // Dynamic procedural rain noise (White noise with rapid filter animation)
        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        this.filterNode = ctx.createBiquadFilter();
        this.filterNode.type = 'bandpass';
        this.filterNode.frequency.setValueAtTime(450, ctx.currentTime);
        this.filterNode.Q.setValueAtTime(1.0, ctx.currentTime);

        whiteNoise.connect(this.filterNode);
        this.filterNode.connect(this.gainNode);

        whiteNoise.start();
        this.source = whiteNoise;
      } else {
        // Alpha state concentration wave (110Hz + 118Hz binaural beat triggers 8Hz alpha mind state)
        const leftOsc = ctx.createOscillator();
        const rightOsc = ctx.createOscillator();
        const merger = ctx.createChannelMerger(2);

        leftOsc.type = 'sine';
        leftOsc.frequency.setValueAtTime(110, ctx.currentTime);

        rightOsc.type = 'sine';
        rightOsc.frequency.setValueAtTime(118, ctx.currentTime);

        leftOsc.connect(merger, 0, 0);
        rightOsc.connect(merger, 0, 1);
        
        merger.connect(this.gainNode);

        leftOsc.start();
        rightOsc.start();
        this.source = leftOsc;

        const oldStop = this.source.stop.bind(this.source);
        this.source.stop = (time) => {
          try { leftOsc.stop(time); } catch (e) {}
          try { rightOsc.stop(time); } catch (e) {}
          if (oldStop) oldStop(time);
        };
      }

      this.gainNode.connect(ctx.destination);
      // Gentle fade-in to prevent popping
      this.gainNode.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.5);
      this.isRunning = true;
    } catch (e) {
      console.error('Failed to boot FocusSoundSynthesizer:', e);
    }
  }

  stop() {
    if (!this.isRunning) return;
    try {
      const ctx = this.ctx;
      const gain = this.gainNode;
      const src = this.source;

      if (ctx && gain && src) {
        // Gentle fade-out before disconnect
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
        
        setTimeout(() => {
          try { src.stop(); } catch (e) {}
          try { ctx.close(); } catch (e) {}
        }, 450);
      }
    } catch (err) {
      console.error('Stop synthesizer failed:', err);
    }
    this.isRunning = false;
    this.ctx = null;
    this.source = null;
    this.gainNode = null;
    this.filterNode = null;
  }
}

export default function FocusModeWidget({
  task,
  isDark,
  currentThemeId,
  onClose,
  onCompleteTask,
  addToast,
}: FocusModeProps) {
  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;
  
  // Custom Timer values (Standard Pomodoro is 25m)
  const defaultTimes = [
    { label: '5 min', seconds: 5 * 60 },
    { label: '15 min', seconds: 15 * 60 },
    { label: '25 min', seconds: 25 * 60 },
    { label: '45 min', seconds: 45 * 60 },
  ];

  const [totalSeconds, setTotalSeconds] = useState(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  
  // Audio state
  const [isAmbientOn, setIsAmbientOn] = useState(false);
  const [ambientType, setAmbientType] = useState<'binaural' | 'rain' | 'space'>('space');
  const synthRef = useRef<FocusSoundSynthesizer | null>(null);

  useEffect(() => {
    synthRef.current = new FocusSoundSynthesizer();
    return () => {
      if (synthRef.current) {
        synthRef.current.stop();
      }
    };
  }, []);

  // Sync isAmbientOn status with audio engine
  useEffect(() => {
    if (synthRef.current) {
      if (isAmbientOn && isActive) {
        synthRef.current.start(ambientType);
      } else {
        synthRef.current.stop();
      }
    }
  }, [isAmbientOn, isActive, ambientType]);

  // Main countdown trigger interval
  useEffect(() => {
    let timerInterval: NodeJS.Timeout | null = null;

    if (isActive && secondsLeft > 0) {
      timerInterval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isActive) {
      setIsActive(false);
      handleFinished();
    }

    return () => {
      if (timerInterval) clearInterval(timerInterval);
    };
  }, [isActive, secondsLeft]);

  // Handle selected preset time changes
  const applyPresetTime = (secs: number) => {
    setIsActive(false);
    setTotalSeconds(secs);
    setSecondsLeft(secs);
    if (synthRef.current) {
      synthRef.current.stop();
    }
    // Simple state indicator toast
    addToast(`Focus session set to ${Math.floor(secs / 60)} minutes. Ready!`, 'info');
  };

  const handleFinished = () => {
    if (synthRef.current) {
      synthRef.current.stop();
    }
    addToast(`🏆 Brilliant job! You completed the Focus Session for: "${task.title}"`, 'success');
    
    // Play completion notification sound via simple synth bip
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // High C
      osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.15); // High E
      osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.3); // High G
      osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.45); // Pure Octave High C

      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.85);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      setTimeout(() => audioCtx.close(), 1000);
    } catch (e) {}
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
    addToast(!isActive ? '💪 Focus session active. Shut out distractions!' : '⏸ Focus session paused.', 'info');
  };

  const resetTimer = () => {
    setIsActive(false);
    setSecondsLeft(totalSeconds);
    if (synthRef.current) {
      synthRef.current.stop();
    }
    addToast('Focus countdown timer reset.', 'info');
  };

  // Human readable time formatter
  const formatTimeStr = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainSecs.toString().padStart(2, '0')}`;
  };

  // Progress circle calculations
  const progressPercent = ((totalSeconds - secondsLeft) / totalSeconds) * 100;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Immersive Dark Blurred Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-xl"
        onClick={() => {
          if (isActive) {
            if (confirm('A focus session is currently running. Do you want to pause and exit?')) {
              if (synthRef.current) synthRef.current.stop();
              onClose();
            }
          } else {
            onClose();
          }
        }}
      />

      {/* Focus Controller Main Board */}
      <motion.div
        initial={{ scale: 0.95, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className={`w-full max-w-lg rounded-3xl border p-6 md:p-8 relative overflow-hidden shadow-2xl z-50 ${
          isDark
            ? 'bg-slate-900/90 border-white/5 text-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.7)]'
            : 'bg-white border-slate-200 text-slate-800 shadow-[0_25px_50px_rgba(0,0,0,0.15)]'
        }`}
      >
        {/* Glow ambient decoration circles absolute position */}
        <div className={`absolute top-0 right-0 w-36 h-36 rounded-full bg-gradient-to-tr ${currentTheme.logoBg} blur-[90px] opacity-35 pointer-events-none`} />
        
        {/* Close Button Header */}
        <div className="flex justify-between items-center mb-6 relative">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl bg-gradient-to-tr ${currentTheme.logoBg} text-white`}>
              <Focus className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-slate-400">
                TaskNova Deep Focus
              </h3>
              <p className="text-[10px] bg-emerald-500/10 text-emerald-500 rounded-full py-0.5 px-2 font-bold inline-block border border-emerald-500/10 mt-0.5">
                Onboarding Level 3
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              if (isActive) {
                if (confirm('Discard session and exit?')) {
                  if (synthRef.current) synthRef.current.stop();
                  onClose();
                }
              } else {
                onClose();
              }
            }}
            className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
              isDark ? 'border-white/5 bg-slate-800/50 hover:bg-slate-800' : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
            }`}
            title="Exit Deep Focus Mode"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Selected Task Showcase */}
        <div className={`rounded-2xl border p-4 mb-6 relative overflow-hidden ${
          isDark ? 'bg-slate-950/40 border-white/5' : 'bg-slate-50 border-slate-100'
        }`}>
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className={`text-[10px] font-extrabold uppercase tracking-wider py-0.5 px-2 rounded-md ${
                isDark ? 'bg-white/5 text-slate-300' : 'bg-slate-200/80 text-slate-600'
              }`}>
                Active Focus Target
              </span>
              <h4 className={`text-base font-bold leading-tight ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                {task.title}
              </h4>
              {task.description && (
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} line-clamp-2`}>
                  {task.description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Large Countdown Progress Ring Board */}
        <div className="flex justify-center flex-col items-center mb-6">
          <div className="relative w-52 h-52 flex items-center justify-center">
            {/* SVG Progress Circle wrapper */}
            <svg className="absolute w-full h-full rotate-[-95deg]" viewBox="0 0 200 200">
              {/* Back track ring */}
              <circle
                className={isDark ? 'stroke-slate-800/80' : 'stroke-slate-100'}
                fill="transparent"
                strokeWidth="7"
                cx="100"
                cy="100"
                r={radius}
              />
              {/* Active countdown fill ring */}
              <motion.circle
                className={isDark ? 'stroke-emerald-400' : 'stroke-emerald-500'}
                fill="transparent"
                strokeWidth="7.5"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset: strokeDashoffset }}
                transition={{ duration: 0.6 }}
                strokeLinecap="round"
                cx="100"
                cy="100"
                r={radius}
              />
            </svg>

            {/* Immersive digital countdown time numbers */}
            <div className="text-center font-mono select-none">
              <h2 className="text-4xl font-extrabold tracking-tight tabular-nums animate-pulse duration-1000">
                {formatTimeStr(secondsLeft)}
              </h2>
              <p className={`text-[10px] uppercase font-extrabold tracking-widest mt-1 ${
                isActive ? 'text-emerald-500 animate-pulse' : 'text-slate-400'
              }`}>
                {isActive ? 'Concentrating' : 'Idle State'}
              </p>
            </div>
          </div>

          {/* Time Preset Picker Buttons Section */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-5">
            {defaultTimes.map((preset) => {
              const isSelectedPreset = totalSeconds === preset.seconds;
              return (
                <button
                  key={preset.seconds}
                  onClick={() => applyPresetTime(preset.seconds)}
                  disabled={isActive}
                  className={`px-3 py-1.5 rounded-xl border text-[11px] font-extrabold transition-all duration-200 whitespace-nowrap ${
                    isActive ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                  } ${
                    isSelectedPreset
                      ? isDark
                        ? `bg-[#000000] ${currentTheme.borderHoverDark} text-slate-100 shadow-md`
                        : 'bg-slate-900 border-slate-900 text-white shadow-md'
                      : isDark
                        ? 'bg-transparent border-white/5 text-slate-400 hover:text-slate-100 hover:bg-white/5'
                        : 'bg-transparent border-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ambient Sound Synthesizer Controls Panel */}
        <div className={`rounded-2xl border p-4 mb-6 ${
          isDark ? 'bg-slate-950/30 border-white/5' : 'bg-slate-50/50 border-slate-100'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Headphones className="w-4 h-4 text-emerald-500" />
              <span className={`text-[11px] font-extrabold uppercase tracking-wider ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Focus Ambient Loops
              </span>
            </div>
            
            <button
              onClick={() => {
                if (!isActive) {
                  addToast('Start the countdown timer first to activate ambient synthesis.', 'info');
                  return;
                }
                setIsAmbientOn(!isAmbientOn);
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-extrabold border transition-all duration-200 cursor-pointer ${
                isAmbientOn
                  ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                  : 'bg-transparent border-slate-200 text-slate-400 hover:text-slate-700'
              }`}
            >
              {isAmbientOn ? <Volume2 className="w-3.5 h-3.5 animate-bounce" /> : <VolumeX className="w-3.5 h-3.5" />}
              {isAmbientOn ? 'Sound Active' : 'Sound Muted'}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'space', name: 'Cosmic Rumble', desc: '70Hz alpha beat' },
              { id: 'rain', name: 'Procedural Rain', desc: 'Generative noise' },
              { id: 'binaural', name: 'Binaural Alpha', desc: '8Hz brain match' },
            ].map((sound) => {
              const isSelected = ambientType === sound.id;
              return (
                <button
                  key={sound.id}
                  onClick={() => {
                    setAmbientType(sound.id as any);
                    if (!isAmbientOn && isActive) {
                      setIsAmbientOn(true);
                    }
                  }}
                  className={`flex flex-col text-left p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? isDark
                        ? `bg-slate-900 ${currentTheme.borderHoverDark} text-slate-100`
                        : `bg-white border-emerald-400 text-slate-900 shadow-sm`
                      : isDark
                        ? 'bg-transparent border-white/5 text-slate-400 hover:text-slate-300 hover:bg-white/5'
                        : 'bg-transparent border-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-[11px] font-extrabold truncate">{sound.name}</span>
                  <span className="text-[8px] text-slate-400 dark:text-slate-500 font-bold truncate mt-0.5 uppercase tracking-wider">{sound.desc}</span>
                </button>
              );
            })}
          </div>
          
          <p className="text-[9px] text-slate-400 font-bold leading-normal mt-2.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-emerald-500" />
            Runs 100% offline via local Web Audio oscillators. No downloads, zero network latency!
          </p>
        </div>

        {/* Primary Controls Row layout */}
        <div className="flex gap-3 justify-center items-center">
          <button
            onClick={resetTimer}
            className={`p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
              isDark ? 'border-white/5 bg-slate-800/30 hover:bg-slate-800 hover:text-white text-slate-400' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
            }`}
            title="Reset timer progress"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={toggleTimer}
            className={`flex-grow py-3 px-5 rounded-2xl text-white font-extrabold text-sm transition-all duration-300 transform hover:scale-[1.01] active:scale-100 cursor-pointer flex items-center justify-center gap-2 bg-gradient-to-r ${currentTheme.progressGradient} ${currentTheme.progressGlow}`}
          >
            {isActive ? (
              <>
                <Pause className="w-4 h-4 fill-white text-white" /> Pause Focus
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white text-white" /> Start Concentration Session
              </>
            )}
          </button>

          {/* Quick task action finisher */}
          <button
            onClick={() => {
              if (confirm('Complete this task and finish the focus session?')) {
                if (synthRef.current) synthRef.current.stop();
                onCompleteTask(task.id);
                onClose();
              }
            }}
            className={`p-3 rounded-2xl border transition-all duration-200 cursor-pointer text-emerald-500 ${
              isDark ? 'border-white/5 bg-slate-800/30 hover:bg-emerald-500/10' : 'border-slate-200 bg-white hover:bg-emerald-50'
            }`}
            title="Force Complete Objective"
          >
            <CheckCircle className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
