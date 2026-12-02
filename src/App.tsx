/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import WorkflowSection from './components/WorkflowSection';
import FAQSection from './components/FAQSection';
import TaskForm from './components/TaskForm';
import StatsSection from './components/StatsSection';
import SearchFilter from './components/SearchFilter';
import CategoriesBento from './components/CategoriesBento';
import EmptyState from './components/EmptyState';
import ToastContainer from './components/ToastContainer';
import ConfettiCanvas from './components/ConfettiCanvas';
import Footer from './components/Footer';
import DragDropTaskList from './components/DragDropTaskList';
import PomodoroTimer from './components/PomodoroTimer';
import CalendarView from './components/CalendarView';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ProfileView from './components/ProfileView';
import { Task, TaskPriority, TaskCategory, FilterStatus, DateFilter, ToastMessage, UserProfile, AppTab, TaskAttachment } from './types';
import LoginModal from './components/LoginModal';
import LoginPage from './components/LoginPage';
import FocusModeWidget from './components/FocusModeWidget';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeAccent, THEMES } from './themes';
import { Sparkles, Trash2, Download } from 'lucide-react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, onSnapshot, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { Analytics } from '@vercel/analytics/react';

const ONBOARDING_TASKS: Task[] = [
  {
    id: 'onboard-1',
    title: 'Explore Drag & Drop & Priority Levels 🚀',
    description: 'Drag tasks to reorder them smoothly. Assign high, medium, or low priority.',
    priority: 'high',
    category: 'study',
    completed: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    dueDate: new Date().toISOString().split('T')[0],
  },
  {
    id: 'onboard-2',
    title: 'Try Pomodoro Focus Session ⏳',
    description: 'Switch to the Pomodoro tab to run a 25/5 focus session with audio notification.',
    priority: 'medium',
    category: 'personal',
    completed: true,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'onboard-3',
    title: 'Review Calendar & Real-Time Analytics 📊',
    description: 'Check out the monthly calendar and progress analytics tab for rich productivity breakdown.',
    priority: 'low',
    category: 'work',
    completed: false,
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
  },
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('tasknova_theme');
    return saved ? saved === 'dark' : true;
  });

  const [themeAccent, setThemeAccent] = useState<ThemeAccent>(() => {
    const saved = localStorage.getItem('tasknova_accent');
    return (saved as ThemeAccent) || 'emerald';
  });

  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('tasknova_user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse user profile:', e);
      }
    }
    return null;
  });

  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<'home' | 'login'>('home');
  const [activeFocusTask, setActiveFocusTask] = useState<Task | null>(null);

  const currentTheme = THEMES[themeAccent] || THEMES.emerald;

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasknova_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved tasks:', e);
      }
    }
    return ONBOARDING_TASKS;
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<DateFilter>('all');
  const [sortBy, setSortBy] = useState<'date' | 'priority'>('date');

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const profile: UserProfile = {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Member',
          email: firebaseUser.email || '',
          country: userProfile?.country || 'United States',
          countryFlag: userProfile?.countryFlag || '🇺🇸',
          loggedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          photoURL: firebaseUser.photoURL || undefined,
          avatarUrl: firebaseUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(firebaseUser.uid)}`,
          role: 'Firebase Verified',
        };
        setUserProfile(profile);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!userProfile?.uid) return;

    const tasksRef = collection(db, 'users', userProfile.uid, 'tasks');
    const unsubscribe = onSnapshot(tasksRef, (snapshot) => {
      if (!snapshot.empty) {
        const firestoreTasks: Task[] = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        } as Task));
        setTasks(firestoreTasks);
      }
    }, (err) => {
      console.warn('Firestore subscription error (offline fallback active):', err);
    });

    return () => unsubscribe();
  }, [userProfile?.uid]);

  useEffect(() => {
    localStorage.setItem('tasknova_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('tasknova_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('tasknova_accent', themeAccent);
  }, [themeAccent]);

  useEffect(() => {
    if (userProfile) {
      localStorage.setItem('tasknova_user_profile', JSON.stringify(userProfile));
    }
  }, [userProfile]);

  const addToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, text: message, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleLogin = (profile: UserProfile) => {
    setUserProfile(profile);
    setIsLoginModalOpen(false);
    setCurrentView('home');
    addToast(`Welcome to TaskNova, ${profile.name}! Realtime sync ready. ⚡`, 'success');
  };

  const handleLogout = () => {
    signOut(auth).catch((e) => console.error('Sign out error:', e));
    setUserProfile(null);
    localStorage.removeItem('tasknova_user_profile');
    addToast('Signed out of session profile.', 'info');
  };

  const handleTriggerLogin = () => {
    setCurrentView('login');
  };

  const saveTaskToFirestore = async (task: Task) => {
    if (userProfile?.uid) {
      try {
        await setDoc(doc(db, 'users', userProfile.uid, 'tasks', task.id), task, { merge: true });
      } catch (err) {
        console.warn('Could not sync task to Firestore:', err);
      }
    }
  };

  const removeTaskFromFirestore = async (taskId: string) => {
    if (userProfile?.uid) {
      try {
        await deleteDoc(doc(db, 'users', userProfile.uid, 'tasks', taskId));
      } catch (err) {
        console.warn('Could not delete task from Firestore:', err);
      }
    }
  };

  const handleAddTask = (
    title: string,
    description: string,
    priority: TaskPriority,
    category: TaskCategory,
    dueDate?: string,
    reminder?: string,
    notes?: string,
    attachments?: TaskAttachment[],
    estimatedTime?: string
  ) => {
    if (editingTask) {
      const updatedTask: Task = {
        ...editingTask,
        title,
        description,
        priority,
        category,
        dueDate,
        reminder,
        notes,
        attachments,
        estimatedTime,
      };
      setTasks((prev) => prev.map((t) => (t.id === editingTask.id ? updatedTask : t)));
      saveTaskToFirestore(updatedTask);
      setEditingTask(null);
      addToast('Task updated successfully!', 'success');
    } else {
      const newTask: Task = {
        id: `task-${Date.now()}`,
        title,
        description,
        priority,
        category,
        dueDate,
        reminder,
        notes,
        attachments,
        estimatedTime,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
      saveTaskToFirestore(newTask);
      addToast('New task created!', 'success');
    }
  };

  const handleToggleComplete = (id: string) => {
    setTasks((prev) => {
      const updated = prev.map((t) => {
        if (t.id === id) {
          const nextState = !t.completed;
          const updatedTask = { ...t, completed: nextState };
          saveTaskToFirestore(updatedTask);
          if (nextState) {
            addToast('Task completed! Keep it up. 🎉', 'success');
          }
          return updatedTask;
        }
        return t;
      });

      const allDone = updated.length > 0 && updated.every((t) => t.completed);
      if (allDone) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }

      return updated;
    });
  };

  const handleStartEdit = (task: Task) => {
    setEditingTask(task);
    setActiveTab('dashboard');
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    addToast('Editing cancelled.', 'info');
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    removeTaskFromFirestore(id);
    addToast('Task deleted.', 'warning');
    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  };

  const handleReorderTasks = (newOrder: Task[]) => {
    setTasks(newOrder);
  };

  const handleClearCompleted = () => {
    const completedIds = tasks.filter((t) => t.completed).map((t) => t.id);
    setTasks((prev) => prev.filter((t) => !t.completed));
    completedIds.forEach((id) => removeTaskFromFirestore(id));
    addToast(`Cleared ${completedIds.length} completed task(s)!`, 'info');
  };

  const handleExportData = () => {
    const jsonStr = JSON.stringify(tasks, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tasknova_export_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    addToast('Exported task database to JSON file!', 'success');
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const endOfWeekDate = new Date();
  endOfWeekDate.setDate(endOfWeekDate.getDate() + 7);
  const endOfWeekStr = endOfWeekDate.toISOString().split('T')[0];

  const filteredTasks = tasks
    .filter((task) => {
      if (activeFilter === 'completed') return task.completed;
      if (activeFilter === 'pending') return !task.completed;
      return true;
    })
    .filter((task) => {
      if (categoryFilter === 'all') return true;
      return task.category === categoryFilter;
    })
    .filter((task) => {
      if (priorityFilter === 'all') return true;
      return task.priority === priorityFilter;
    })
    .filter((task) => {
      if (dateFilter === 'all') return true;
      if (dateFilter === 'has_date') return Boolean(task.dueDate);
      if (dateFilter === 'today') return task.dueDate === todayStr;
      if (dateFilter === 'this_week') return task.dueDate && task.dueDate >= todayStr && task.dueDate <= endOfWeekStr;
      if (dateFilter === 'overdue') return task.dueDate && task.dueDate < todayStr && !task.completed;
      return true;
    })
    .filter((task) => {
      const query = searchQuery.toLowerCase().trim();
      if (!query) return true;
      return (
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query) ||
        (task.notes && task.notes.toLowerCase().includes(query))
      );
    })
    .sort((a, b) => {
      if (sortBy === 'priority') {
        const weight = { high: 3, medium: 2, low: 1 };
        return weight[b.priority] - weight[a.priority];
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div
      id="app-container"
      className={`min-h-screen flex flex-col transition-all duration-500 relative overflow-x-hidden ${
        isDark
          ? 'bg-[#020604] text-slate-100 selection:bg-slate-800'
          : 'bg-[#f5faf7] text-slate-800 selection:bg-slate-200'
      }`}
      style={isDark ? { backgroundImage: currentTheme.backgroundDark } : undefined}
    >
      <div className={`absolute top-24 left-[10%] w-[450px] h-[450px] rounded-full blur-[110px] pointer-events-none ${currentTheme.ambientGlows.color1}`} />
      <div className={`absolute top-[40%] right-[10%] w-[400px] h-[400px] rounded-full blur-[110px] pointer-events-none ${currentTheme.ambientGlows.color2}`} />

      <ConfettiCanvas active={showConfetti} />
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <Header
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        currentThemeId={themeAccent}
        onSelectThemeAccent={(accent) => {
          setThemeAccent(accent);
          addToast(`Theme accent updated to ${THEMES[accent].name}! 🎨`, 'success');
        }}
        user={userProfile}
        onLogout={handleLogout}
        onTriggerLogin={handleTriggerLogin}
        currentView={currentView}
        onNavigateView={(view) => setCurrentView(view)}
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
      />

      {currentView === 'login' ? (
        <LoginPage
          isDark={isDark}
          currentThemeId={themeAccent}
          user={userProfile}
          onLogin={handleLogin}
          onLogout={handleLogout}
          onBackToHome={() => setCurrentView('home')}
          addToast={addToast}
        />
      ) : (
        <>
          <HeroSection
            isDark={isDark}
            currentThemeId={themeAccent}
            taskCount={totalTasks}
            completedCount={completedTasks}
          />

          <FeaturesSection isDark={isDark} currentThemeId={themeAccent} />
          <WorkflowSection isDark={isDark} currentThemeId={themeAccent} />

          <section id="demo" className="py-12 md:py-16 relative">
            <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dashed border-slate-700/20 dark:border-white/10 pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-1">
                    <Sparkles className="w-3.5 h-3.5" /> Workspace Mode
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                    {activeTab === 'dashboard' && 'Tasks & Drag & Drop Dashboard'}
                    {activeTab === 'calendar' && 'Monthly Calendar Schedule'}
                    {activeTab === 'pomodoro' && 'Pomodoro Focus Timer'}
                    {activeTab === 'analytics' && 'Productivity Analytics'}
                    {activeTab === 'profile' && 'User Settings & Data Sync'}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleExportData}
                    className="px-3 py-2 rounded-xl border border-slate-700 bg-slate-900/40 text-xs font-bold hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
                    title="Export tasks as JSON file"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" /> Export JSON
                  </button>

                  {completedTasks > 0 && (
                    <button
                      onClick={handleClearCompleted}
                      className="px-3 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400 text-xs font-bold hover:bg-rose-500/20 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Clear Completed
                    </button>
                  )}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'dashboard' && (
                  <motion.div
                    key="tab-dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                  >
                    <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
                      <TaskForm
                        onSubmitTask={handleAddTask}
                        initialTask={editingTask}
                        onCancelEdit={editingTask ? handleCancelEdit : undefined}
                        isDark={isDark}
                        currentThemeId={themeAccent}
                      />

                      <StatsSection
                        total={totalTasks}
                        completed={completedTasks}
                        pending={pendingTasks}
                        isDark={isDark}
                        currentThemeId={themeAccent}
                      />

                      <CategoriesBento
                        tasks={tasks}
                        isDark={isDark}
                        currentThemeId={themeAccent}
                      />
                    </div>

                    <div className="lg:col-span-7 flex flex-col gap-6">
                      <SearchFilter
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        activeFilter={activeFilter}
                        onFilterChange={setActiveFilter}
                        categoryFilter={categoryFilter}
                        onCategoryFilterChange={setCategoryFilter}
                        priorityFilter={priorityFilter}
                        onPriorityFilterChange={setPriorityFilter}
                        dateFilter={dateFilter}
                        onDateFilterChange={setDateFilter}
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                        onResetFilters={() => {
                          setSearchQuery('');
                          setActiveFilter('all');
                          setCategoryFilter('all');
                          setPriorityFilter('all');
                          setDateFilter('all');
                        }}
                        isDark={isDark}
                        currentThemeId={themeAccent}
                      />

                      {filteredTasks.length > 0 ? (
                        <DragDropTaskList
                          tasks={filteredTasks}
                          onReorder={handleReorderTasks}
                          onToggleComplete={handleToggleComplete}
                          onEdit={handleStartEdit}
                          onDelete={handleDeleteTask}
                          onStartFocus={setActiveFocusTask}
                          isDark={isDark}
                          currentThemeId={themeAccent}
                        />
                      ) : (
                        <EmptyState
                          isSearchActive={searchQuery.length > 0 || categoryFilter !== 'all' || priorityFilter !== 'all'}
                          onClearSearch={() => {
                            setSearchQuery('');
                            setCategoryFilter('all');
                            setPriorityFilter('all');
                            setDateFilter('all');
                          }}
                          isDark={isDark}
                        />
                      )}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'calendar' && (
                  <motion.div
                    key="tab-calendar"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <CalendarView
                      tasks={tasks}
                      onEdit={handleStartEdit}
                      onToggleComplete={handleToggleComplete}
                      isDark={isDark}
                      currentThemeId={themeAccent}
                    />
                  </motion.div>
                )}

                {activeTab === 'pomodoro' && (
                  <motion.div
                    key="tab-pomodoro"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <PomodoroTimer
                      tasks={tasks}
                      isDark={isDark}
                      currentThemeId={themeAccent}
                      addToast={addToast}
                    />
                  </motion.div>
                )}

                {activeTab === 'analytics' && (
                  <motion.div
                    key="tab-analytics"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <AnalyticsDashboard
                      tasks={tasks}
                      isDark={isDark}
                      currentThemeId={themeAccent}
                    />
                  </motion.div>
                )}

                {activeTab === 'profile' && (
                  <motion.div
                    key="tab-profile"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ProfileView
                      user={userProfile}
                      tasks={tasks}
                      isDark={isDark}
                      onToggleTheme={handleToggleTheme}
                      currentThemeId={themeAccent}
                      onSelectThemeAccent={(accent) => setThemeAccent(accent)}
                      onLogout={handleLogout}
                      onTriggerLogin={handleTriggerLogin}
                      onClearCompletedTasks={handleClearCompleted}
                      addToast={addToast}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </section>

          <FAQSection isDark={isDark} currentThemeId={themeAccent} />
        </>
      )}

      <LoginModal
        isOpen={isLoginModalOpen}
        isDark={isDark}
        currentThemeId={themeAccent}
        onLogin={handleLogin}
        onClose={() => setIsLoginModalOpen(false)}
      />

      <AnimatePresence>
        {activeFocusTask && (
          <FocusModeWidget
            task={activeFocusTask}
            isDark={isDark}
            currentThemeId={themeAccent}
            onClose={() => setActiveFocusTask(null)}
            onCompleteTask={(id) => {
              handleToggleComplete(id);
              setActiveFocusTask(null);
            }}
            addToast={addToast}
          />
        )}
      </AnimatePresence>

      <Footer isDark={isDark} currentThemeId={themeAccent} />
      <Analytics />
    </div>
  );
}
