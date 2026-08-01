import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LogIn, 
  UserPlus, 
  Mail, 
  Lock, 
  User, 
  Globe, 
  Eye, 
  EyeOff, 
  Sparkles, 
  ArrowLeft, 
  ShieldCheck, 
  Target,
  LogOut,
  Key,
} from 'lucide-react';
import { UserProfile } from '../types';
import { THEMES, ThemeAccent } from '../themes';
import { COUNTRIES } from './LoginModal';
import { auth, googleProvider } from '../firebase';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';

interface LoginPageProps {
  isDark: boolean;
  currentThemeId: ThemeAccent;
  user: UserProfile | null;
  onLogin: (profile: UserProfile) => void;
  onLogout: () => void;
  onBackToHome: () => void;
  addToast: (msg: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

export default function LoginPage({
  isDark,
  currentThemeId,
  user,
  onLogin,
  onLogout,
  onBackToHome,
  addToast,
}: LoginPageProps) {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [countryIndex, setCountryIndex] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const currentTheme = THEMES[currentThemeId] || THEMES.emerald;
  const selectedCountry = COUNTRIES[countryIndex] || COUNTRIES[0];

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await signInWithPopup(auth, googleProvider);
      const firebaseUser = res.user;
      const profile: UserProfile = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || 'Google User',
        email: firebaseUser.email || '',
        country: selectedCountry.name,
        countryFlag: selectedCountry.flag,
        loggedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        photoURL: firebaseUser.photoURL || undefined,
        avatarUrl: firebaseUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(firebaseUser.displayName || 'Google')}`,
        role: 'Verified Google Account',
      };
      onLogin(profile);
      addToast(`Welcome ${profile.name}! Signed in with Google. 🎉`, 'success');
    } catch (err: unknown) {
      console.error('Google Sign-In Error:', err);
      const error = err as { message?: string };
      setErrorMsg(error.message || 'Failed to sign in with Google');
      addToast('Google Sign-In failed or popup was closed', 'warning');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!password || password.length < 6) {
      setErrorMsg('Password must be at least 6 characters for Firebase Auth.');
      return;
    }

    if (authMode === 'signup' && !name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    setLoading(true);
    try {
      if (authMode === 'signup') {
        const userCred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(userCred.user, { displayName: name.trim() });
        const profile: UserProfile = {
          uid: userCred.user.uid,
          name: name.trim(),
          email: email.trim(),
          country: selectedCountry.name,
          countryFlag: selectedCountry.flag,
          loggedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name.trim())}`,
          role: 'Pro Firebase User',
        };
        onLogin(profile);
        addToast(`Account created for ${profile.name}! 🎉`, 'success');
      } else {
        const userCred = await signInWithEmailAndPassword(auth, email.trim(), password);
        const displayName = userCred.user.displayName || email.split('@')[0];
        const profile: UserProfile = {
          uid: userCred.user.uid,
          name: displayName,
          email: email.trim(),
          country: selectedCountry.name,
          countryFlag: selectedCountry.flag,
          loggedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          avatarUrl: userCred.user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(displayName)}`,
          role: 'Verified Firebase User',
        };
        onLogin(profile);
        addToast(`Welcome back, ${profile.name}! 🎉`, 'success');
      }
    } catch (err: unknown) {
      console.error('Firebase Auth Error:', err);
      const error = err as { message?: string };
      setErrorMsg(error.message || 'Authentication error. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    const profile: UserProfile = {
      name: 'Alex Rivera',
      email: 'alex.rivera@example.com',
      country: 'United States',
      countryFlag: '🇺🇸',
      loggedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      role: 'Guest Tester',
    };

    onLogin(profile);
    addToast('Logged in with Demo Account! 🚀', 'success');
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail || !resetEmail.includes('@')) {
      addToast('Please provide a valid account email.', 'warning');
      return;
    }
    setIsResetModalOpen(false);
    addToast(`Password reset link sent to ${resetEmail}`, 'success');
    setResetEmail('');
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative">
      
      {/* Back to Web Page Navigation */}
      <div className="w-full max-w-md mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToHome}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer border ${
            isDark
              ? 'bg-slate-900/80 border-white/10 text-slate-300 hover:text-white hover:bg-slate-800'
              : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4" /> Back to Workspace
        </button>

        <span className="text-xs font-extrabold text-emerald-500 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" /> Firebase Auth Active
        </span>
      </div>

      {/* Main Authentication Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className={`w-full max-w-md rounded-3xl border p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden ${
          isDark
            ? 'bg-slate-950/90 border-white/10 text-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.6)]'
            : 'bg-white border-slate-200 text-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.08)]'
        }`}
      >
        <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${currentTheme.progressGradient}`} />

        {user ? (
          <div className="space-y-6 text-center">
            <div className="flex flex-col items-center">
              <div className="relative mb-3">
                <img
                  src={user.photoURL || user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'}
                  alt={user.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-emerald-500/30 shadow-lg"
                />
                <span className="absolute bottom-0 right-0 text-xl select-none bg-slate-900 rounded-full p-1 border border-white/10 shadow">
                  {user.countryFlag}
                </span>
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2 justify-center">
                {user.name}
              </h2>
              <p className="text-xs font-semibold text-slate-400 mt-0.5">
                {user.email || 'authenticated_session@tasknova.app'}
              </p>

              <span className="mt-2 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {user.role || 'Active Member'} • Logged in {user.loggedInAt}
              </span>
            </div>

            <div className={`p-4 rounded-2xl border text-left space-y-2.5 text-xs font-medium ${
              isDark ? 'bg-slate-900/60 border-white/5 text-slate-300' : 'bg-slate-50 border-slate-100 text-slate-600'
            }`}>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-bold">Region & Country</span>
                <span className="font-extrabold text-slate-200">{user.countryFlag} {user.country}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-bold">Cloud Sync</span>
                <span className="font-extrabold text-emerald-500">Firebase Firestore Realtime</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={onBackToHome}
                className={`w-full py-3.5 px-4 rounded-2xl font-extrabold text-xs text-white shadow-lg transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 bg-gradient-to-r ${currentTheme.progressGradient}`}
              >
                <Target className="w-4 h-4" /> Go to App Dashboard
              </button>

              <button
                type="button"
                onClick={onLogout}
                className={`w-full py-3 px-4 rounded-2xl border font-bold text-xs transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
                  isDark
                    ? 'border-rose-500/20 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20'
                    : 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100'
                }`}
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-tr ${currentTheme.logoBg} text-white shadow-lg mb-1`}>
                <Target className="w-6 h-6 animate-pulse" />
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                {authMode === 'signin' ? 'Welcome Back to TaskNova' : 'Create Your Free Account'}
              </h2>
              <p className="text-xs font-medium text-slate-400">
                Sign in to sync tasks across all devices via Firebase
              </p>
            </div>

            {/* Google Sign-In Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full py-3 px-4 rounded-2xl border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-xs font-bold text-slate-100 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z" />
                <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9c-.3-.8-.5-1.7-.5-2.6z" />
                <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-slate-800 w-full" />
              <span className="absolute px-3 text-[10px] font-bold text-slate-500 bg-slate-950">OR EMAIL</span>
            </div>

            {/* Auth Mode Toggle Tabs */}
            <div className={`p-1 rounded-2xl border flex items-center text-xs font-bold ${
              isDark ? 'bg-slate-900/80 border-white/10' : 'bg-slate-100 border-slate-200'
            }`}>
              <button
                type="button"
                onClick={() => { setAuthMode('signin'); setErrorMsg(''); }}
                className={`flex-1 py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  authMode === 'signin'
                    ? `bg-gradient-to-r ${currentTheme.progressGradient} text-white shadow-md`
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <LogIn className="w-3.5 h-3.5" /> Sign In
              </button>

              <button
                type="button"
                onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
                className={`flex-1 py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  authMode === 'signup'
                    ? `bg-gradient-to-r ${currentTheme.progressGradient} text-white shadow-md`
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" /> Sign Up
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold text-center">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {authMode === 'signup' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="e.g. Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                        isDark ? 'bg-slate-900/80 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                      isDark ? 'bg-slate-900/80 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full pl-10 pr-10 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                      isDark ? 'bg-slate-900/80 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3.5 px-4 rounded-2xl font-extrabold text-xs text-white shadow-lg transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 bg-gradient-to-r ${currentTheme.progressGradient}`}
              >
                {loading ? 'Authenticating...' : authMode === 'signin' ? 'Sign In with Email' : 'Create Account'}
              </button>
            </form>

            <button
              type="button"
              onClick={handleGuestLogin}
              className="w-full py-2.5 px-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-400" /> Demo Guest Account
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
