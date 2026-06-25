import React from 'react';
import { FolderKanban, Clock, Activity, CheckCircle2 } from 'lucide-react';

export const MetricsGrid = ({ tasks = [] }) => {
  const total = tasks.length;
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const inProgress = tasks.filter(t => t.status === 'In Progress').length;
  const completed = tasks.filter(t => t.status === 'Completed').length;

  const metrics = [
    {
      id: 'metric-total',
      title: 'Total Projects',
      count: total,
      icon: FolderKanban,
      color: 'text-indigo-600 dark:text-indigo-400',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/40',
      borderColor: 'border-indigo-100 dark:border-indigo-900/50',
      gradient: 'from-indigo-500/10 to-transparent'
    },
    {
      id: 'metric-pending',
      title: 'Pending Tasks',
      count: pending,
      icon: Clock,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-950/40',
      borderColor: 'border-amber-100 dark:border-amber-900/50',
      gradient: 'from-amber-500/10 to-transparent'
    },
    {
      id: 'metric-progress',
      title: 'In Progress',
      count: inProgress,
      icon: Activity,
      color: 'text-sky-600 dark:text-sky-400',
      bgColor: 'bg-sky-50 dark:bg-sky-950/40',
      borderColor: 'border-sky-100 dark:border-sky-900/50',
      gradient: 'from-sky-500/10 to-transparent'
    },
    {
      id: 'metric-completed',
      title: 'Completed',
      count: completed,
      icon: CheckCircle2,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
      borderColor: 'border-emerald-100 dark:border-emerald-900/50',
      gradient: 'from-emerald-500/10 to-transparent'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <div
            key={m.id}
            id={m.id}
            className={`relative overflow-hidden p-6 rounded-2xl bg-white dark:bg-slate-800 border ${m.borderColor} shadow-sm hover-lift transition-all duration-300`}
          >
            {/* Background gradient flare */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${m.gradient} rounded-bl-full pointer-events-none`} />
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {m.title}
                </p>
                <h3 className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">
                  {m.count}
                </h3>
              </div>
              <div className={`p-3 rounded-xl ${m.bgColor} ${m.color} z-10`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MetricsGrid;
