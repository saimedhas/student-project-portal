import React from 'react';
import { Calendar, Edit3, Trash2 } from 'lucide-react';

export const TaskCard = ({ task, onEdit, onDelete }) => {
  const { title, description, status, createdAt } = task;

  const statusStyles = {
    'Pending': {
      bg: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200/50 dark:border-amber-900/50',
      dot: 'bg-amber-500',
    },
    'In Progress': {
      bg: 'bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-200/50 dark:border-sky-900/50',
      dot: 'bg-sky-500',
    },
    'Completed': {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200/50 dark:border-emerald-900/50',
      dot: 'bg-emerald-500',
    }
  };

  const currentStatus = statusStyles[status] || statusStyles['Pending'];

  // Format date nicely
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div
      className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/50 p-6 shadow-sm hover-lift transition-all duration-300 flex flex-col justify-between"
      id={`task-card-${task.id || task._id}`}
    >
      <div>
        {/* Card Header (Status Badge & Actions) */}
        <div className="flex items-center justify-between mb-4">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border ${currentStatus.bg}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${currentStatus.dot} animate-pulse`} />
            {status}
          </span>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors duration-200"
              title="Edit Project"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(task)}
              className="p-1.5 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors duration-200"
              title="Delete Project"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Card Title & Description */}
        <h4 className="text-base font-bold text-slate-800 dark:text-white mb-2 line-clamp-1 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
          {title}
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-3 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Card Footer (Creation Date) */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-700/30 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          {formatDate(createdAt)}
        </span>
        
        {/* Storage Tag Indicator */}
        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-[10px] uppercase font-mono tracking-wider text-slate-400 dark:text-slate-500">
          {String(task.id || task._id).startsWith('mem_') ? 'in-mem' : 'db'}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
