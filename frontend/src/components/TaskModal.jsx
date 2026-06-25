import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export const TaskModal = ({ isOpen, onClose, onSubmit, task = null }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  
  // Validation error states
  const [errors, setErrors] = useState({ title: '', description: '' });
  const [touched, setTouched] = useState({ title: false, description: false });

  // Reset fields when task changes or modal opens
  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setStatus(task.status || 'Pending');
    } else {
      setTitle('');
      setDescription('');
      setStatus('Pending');
    }
    setErrors({ title: '', description: '' });
    setTouched({ title: false, description: false });
  }, [task, isOpen]);

  // Real-time validation
  useEffect(() => {
    const newErrors = {};
    if (touched.title && (!title || title.trim() === '')) {
      newErrors.title = 'Project title is required';
    }
    if (touched.description && (!description || description.trim() === '')) {
      newErrors.description = 'Project description is required';
    }
    setErrors(newErrors);
  }, [title, description, touched]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mark fields as touched
    setTouched({ title: true, description: true });

    // Validate
    const hasErrors = !title.trim() || !description.trim();
    if (hasErrors) {
      setErrors({
        title: !title.trim() ? 'Project title is required' : '',
        description: !description.trim() ? 'Project description is required' : ''
      });
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      status
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      {/* Backdrop click closer */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-2xl p-6 transition-all duration-300 transform scale-100 animate-slide-up z-10">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100 dark:border-slate-700/50">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            {task ? 'Edit Project Task' : 'Add New Project Task'}
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4 mb-6">
            
            {/* Title Input */}
            <div>
              <label htmlFor="modal-title" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Project Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="modal-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, title: true }))}
                placeholder="Enter a descriptive title..."
                className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900/30 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
                  errors.title 
                    ? 'border-rose-300 dark:border-rose-900 focus:ring-rose-500' 
                    : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500'
                }`}
              />
              {errors.title && (
                <p className="mt-1.5 text-xs font-medium text-rose-500 dark:text-rose-400">
                  {errors.title}
                </p>
              )}
            </div>

            {/* Description Input */}
            <div>
              <label htmlFor="modal-description" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Project Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="modal-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, description: true }))}
                placeholder="Detail the project goals, requirements, or progress..."
                rows={4}
                className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900/30 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 resize-none ${
                  errors.description 
                    ? 'border-rose-300 dark:border-rose-900 focus:ring-rose-500' 
                    : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500'
                }`}
              />
              {errors.description && (
                <p className="mt-1.5 text-xs font-medium text-rose-500 dark:text-rose-400">
                  {errors.description}
                </p>
              )}
            </div>

            {/* Status Select */}
            <div>
              <label htmlFor="modal-status" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Progress Status
              </label>
              <select
                id="modal-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/30 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 cursor-pointer"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/50">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 text-sm font-semibold transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md hover:shadow-indigo-500/20 text-sm font-bold transition-all duration-200"
            >
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default TaskModal;
