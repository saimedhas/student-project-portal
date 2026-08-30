import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { Database, ServerCrash, GraduationCap, Github } from 'lucide-react';
import MetricsGrid from './components/MetricsGrid';
import ControlCenter from './components/ControlCenter';
import TaskCard from './components/TaskCard';
import TaskModal from './components/TaskModal';
import ConfirmationModal from './components/ConfirmationModal';
import Spinner from './components/Spinner';
import EmptyState from './components/EmptyState';
import ReactBitsPreloader from './components/ReactBitsPreloader';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [storageMode, setStorageMode] = useState('checking'); // 'checking' | 'mongodb' | 'in-memory-fallback'
  
  // Filtering & Sorting State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');

  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Default to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Modal States
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingTask, setDeletingTask] = useState(null);

  // Sync dark mode class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Load tasks (Debounced search input)
  useEffect(() => {
    const fetchTasks = async () => {
      setIsLoading(true);
      try {
        const params = {};
        if (search.trim()) params.search = search.trim();
        if (statusFilter) params.status = statusFilter;
        if (sortOrder) params.sort = sortOrder;

        const response = await axios.get(API_URL, { params });
        if (response.data && response.data.success) {
          setTasks(response.data.data);
          setStorageMode(response.data.storage || 'mongodb');
        }
      } catch (error) {
        console.error('Failed to load tasks:', error);
        toast.error('Failed to communicate with the server. Is backend running?', {
          id: 'server-error-toast'
        });
        setStorageMode('offline');
      } finally {
        setIsLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchTasks();
    }, 250);

    return () => clearTimeout(delayDebounce);
  }, [search, statusFilter, sortOrder]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // Trigger modal handlers
  const handleOpenAddTask = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditTask = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleOpenDeleteTask = (task) => {
    setDeletingTask(task);
    setIsDeleteModalOpen(true);
  };

  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setSortOrder('newest');
  };

  // CRUD Operations
  const handleSaveTask = async (taskData) => {
    try {
      if (editingTask) {
        // Edit Mode
        const id = editingTask.id || editingTask._id;
        const response = await axios.put(`${API_URL}/${id}`, taskData);
        if (response.data?.success) {
          toast.success('Project task updated successfully!');
          // Quick local state update to prevent UI flickers before refetching
          setTasks(prev => prev.map(t => (t.id === id || t._id === id) ? response.data.data : t));
        }
      } else {
        // Create Mode
        const response = await axios.post(API_URL, taskData);
        if (response.data?.success) {
          toast.success('New project task created!');
          setTasks(prev => [response.data.data, ...prev]);
        }
      }
      setIsTaskModalOpen(false);
      setEditingTask(null);
    } catch (error) {
      console.error('Save action failed:', error);
      const errorMsg = error.response?.data?.error || 'Failed to save project task.';
      toast.error(errorMsg);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingTask) return;
    try {
      const id = deletingTask.id || deletingTask._id;
      const response = await axios.delete(`${API_URL}/${id}`);
      if (response.data?.success) {
        toast.success('Project task deleted successfully!');
        setTasks(prev => prev.filter(t => (t.id !== id && t._id !== id)));
      }
      setIsDeleteModalOpen(false);
      setDeletingTask(null);
    } catch (error) {
      console.error('Delete action failed:', error);
      const errorMsg = error.response?.data?.error || 'Failed to delete task.';
      toast.error(errorMsg);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* React Bits Animated Preloader & Cold Start Gesture */}
      <ReactBitsPreloader isLoading={isLoading} />

      <Toaster 
        position="top-right"
        toastOptions={{
          className: 'dark:bg-slate-800 dark:text-white border dark:border-slate-700',
          duration: 3500
        }} 
      />

      {/* Premium Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white tracking-tight">
                Project Portal
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-medium">
                Student Mini Project Management
              </p>
            </div>
          </div>

          {/* Database Mode Status Badge */}
          <div className="flex items-center gap-3">
            {storageMode === 'mongodb' ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50">
                <Database className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Database Mode:</span> MongoDB
              </div>
            ) : storageMode === 'in-memory-fallback' ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-900/50 animate-pulse">
                <ServerCrash className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Fallback:</span> In-Memory
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50">
                <ServerCrash className="w-3.5 h-3.5" />
                Offline
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* KPI Metrics Summary Row */}
        <MetricsGrid tasks={tasks} />

        {/* Filters and Control panel */}
        <ControlCenter
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          onAddTaskClick={handleOpenAddTask}
        />

        {/* Loading and Card List layout */}
        {isLoading ? (
          <div className="py-24">
            <Spinner message="Syncing student project files..." />
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState 
            isSearch={!!(search.trim() || statusFilter)} 
            onClearFilters={handleClearFilters} 
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {tasks.map((task) => (
              <TaskCard
                key={task.id || task._id}
                task={task}
                onEdit={handleOpenEditTask}
                onDelete={handleOpenDeleteTask}
              />
            ))}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="py-8 mt-24 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-400">
        <p className="flex items-center justify-center gap-1">
          Developed for Student Mini Project Portfolios
        </p>
      </footer>

      {/* Task Creation/Editing Custom Modal Overlay */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleSaveTask}
        task={editingTask}
      />

      {/* Deletion Custom Modal Overlay */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingTask(null);
        }}
        onConfirm={handleDeleteConfirm}
        task={deletingTask}
      />
    </div>
  );
}

export default App;
