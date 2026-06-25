import React from 'react';
import { ClipboardList, SearchSlash } from 'lucide-react';

export const EmptyState = ({ isSearch = false, onClearFilters }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 max-w-md mx-auto my-8 transition-all duration-300 animate-fade-in">
      <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
        {isSearch ? (
          <SearchSlash className="w-8 h-8" />
        ) : (
          <ClipboardList className="w-8 h-8" />
        )}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
        {isSearch ? 'No projects or tasks found' : 'No projects listed yet'}
      </h3>
      <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
        {isSearch 
          ? "We couldn't find any tasks matching your filters or search terms. Try refining your keywords or changing the status filter."
          : "Get started by adding your first student mini project task using the 'Add Task' button."
        }
      </p>
      {isSearch && onClearFilters && (
        <button
          onClick={onClearFilters}
          className="px-4 py-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/30 hover:bg-indigo-100 dark:hover:bg-indigo-950/50 rounded-lg transition-all duration-200"
        >
          Reset Filters & Search
        </button>
      )}
    </div>
  );
};

export default EmptyState;
