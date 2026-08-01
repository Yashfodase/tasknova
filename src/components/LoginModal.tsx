import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, User, Globe, MapPin, Sparkles, X } from 'lucide-react';
import { UserProfile } from '../types';
import { THEMES, ThemeAccent } from '../themes';

interface LoginModalProps {
  isOpen: boolean;
  isDark: boolean;
  currentThemeId: ThemeAccent;
  onLogin: (profile: UserProfile) => void;
  onClose?: () => void;
}

export const COUNTRIES = [
  { name: 'United States', code: 'US', flag: '🇺🇸' },
  { name: 'India', code: 'IN', flag: '🇮🇳' },
  { name: 'United Kingdom', code: 'GB', flag: '🇬🇧' },
  { name: 'Canada', code: 'CA', flag: '🇨🇦' },
  { name: 'Australia', code: 'AU', flag: '🇦🇺' },
  { name: 'Germany', code: 'DE', flag: '🇩🇪' },
  { name: 'France', code: 'FR', flag: '🇫🇷' },
  { name: 'Japan', code: 'JP', flag: '🇯🇵' },
  { name: 'Brazil', code: 'BR', flag: '🇧🇷' },
  { name: 'Spain', code: 'ES', flag: '🇪🇸' },
  { name: 'Italy', code: 'IT', flag: '🇮🇹' },
  { name: 'Netherlands', code: 'NL', flag: '🇳🇱' },
  { name: 'Singapore', code: 'SG', flag: '🇸🇬' },
  { name: 'New Zealand', code: 'NZ', flag: '🇳🇿' },
  { name: 'Mexico', code: 'MX', flag: '🇲🇽' },
  { name: 'South Africa', code: 'ZA', flag: '🇿🇦' },
  { name: 'South Korea', code: 'KR', flag: '🇰🇷' },
  { name: 'Ireland', code: 'IE', flag: '🇮🇪' },
  { name: 'Sweden', code: 'SE', flag: '🇸🇪' },
  { name: 'Switzerland', code: 'CH', flag: '🇨🇭' },
  { name: 'Norway', code: 'NO', flag: '🇳🇴' },
  { name: 'Denmark', code: 'DK', flag: '🇩🇰' },
  { name: 'Finland', code: 'FI', flag: '🇫🇮' },
  { name: 'United Arab Emirates', code: 'AE', flag: '🇦🇪' },
  { name: 'Saudi Arabia', code: 'SA', flag: '🇸🇦' },
];

export default function LoginModal({ isOpen, isDark, currentThemeId, onLogin, onClose }: LoginModalProps) {
  const [name, setName] = useState('');
  const [countryIndex, setCountryIndex] = useState(0); // Default to United States
  const [errorMsg, setErrorMsg] = useState('');

  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please specify a username or displayName.');
      return;
    }
    setErrorMsg('');
    const selectedCountry = COUNTRIES[countryIndex];
    onLogin({
      name: name.trim(),
      country: selectedCountry.name,
      countryFlag: selectedCountry.flag,
      loggedInAt: new Date().toISOString(),
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Blur Background Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#000000]/60 backdrop-blur-md cursor-pointer"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 10, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className={`w-full max-w-md rounded-3xl border p-6 relative overflow-hidden shadow-2xl z-50 ${
              isDark
                ? 'bg-[#0f171c]/95 border-slate-800 text-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.6)]'
                : 'bg-white/95 border-slate-200 text-slate-800 shadow-[0_20px_45px_rgba(0,0,0,0.15)]'
            }`}
          >
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className={`absolute top-4 right-4 p-2 rounded-full border transition-all duration-200 cursor-pointer ${
                  isDark ? 'border-white/10 text-slate-400 hover:text-white hover:bg-white/10' : 'border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
                title="Dismiss and explore web page"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            {/* Visual Header Graphic */}
            <div className="flex flex-col items-center text-center space-y-2 mb-6">
              <div className={`p-3.5 rounded-2xl bg-gradient-to-tr ${currentTheme.logoBg} text-white shadow-lg ${currentTheme.logoGlow} mb-1 animate-bounce duration-1000`}>
                <LogIn className="w-6 h-6" />
              </div>
              <h2 className={`text-xl font-extrabold tracking-tight ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                Welcome to TaskNova
              </h2>
              <p className={`text-xs max-w-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Set up your personal display identity. We adapt your profile details with country layouts!
              </p>
            </div>

            {/* Error Segment */}
            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-semibold flex items-center gap-1.5 animate-pulse">
                <span>⚠️</span> {errorMsg}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={`block text-[11px] font-extrabold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Your Name / Display Nickname
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (e.target.value.trim()) setErrorMsg('');
                    }}
                    maxLength={30}
                    placeholder="e.g. Alex"
                    className={`w-full py-2.5 pl-10 pr-4 rounded-xl text-sm font-bold border outline-none transition-all duration-200 ${
                      isDark
                        ? 'bg-slate-900 border-slate-800 focus:border-slate-500 text-slate-100'
                        : 'bg-slate-50 border-slate-200 focus:border-slate-400 text-slate-800'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-[11px] font-extrabold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Select Your Country
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Globe className="w-4 h-4" />
                  </span>
                  <select
                    value={countryIndex}
                    onChange={(e) => setCountryIndex(Number(e.target.value))}
                    className={`w-full py-2.5 pl-10 pr-4 rounded-xl text-sm font-bold border outline-none transition-all duration-200 appearance-none cursor-pointer ${
                      isDark
                        ? 'bg-slate-900 border-slate-800 focus:border-slate-500 text-slate-100'
                        : 'bg-slate-50 border-slate-200 focus:border-slate-400 text-slate-800'
                    }`}
                  >
                    {COUNTRIES.map((country, index) => (
                      <option key={country.code} value={index}>
                        {country.flag} {country.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Selection Showcase Badge */}
              <div className={`p-3 rounded-xl border flex items-center justify-between transition-all duration-300 ${
                isDark ? 'bg-slate-900/60 border-slate-800/80' : 'bg-slate-50 border-slate-100'
              }`}>
                <div className="flex items-center gap-2">
                  <span className="text-xl leading-none">{COUNTRIES[countryIndex].flag}</span>
                  <div>
                    <p className={`text-[11px] font-extrabold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      {COUNTRIES[countryIndex].name}
                    </p>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                      Flag & Localized Experience
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded-full text-[9px] font-bold">
                  <Sparkles className="w-2.5 h-2.5" />
                  Country Ready
                </div>
              </div>

              {/* Action Buttons */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3.5 rounded-xl bg-gradient-to-r ${currentTheme.progressGradient} text-white font-extrabold text-xs transition-all duration-300 shadow-xl ${currentTheme.progressGlow} cursor-pointer flex items-center justify-center gap-1.5`}
              >
                Assemble Workspace <MapPin className="w-3.5 h-3.5" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
