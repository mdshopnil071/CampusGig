import React from 'react';
import { FiSearch, FiRotateCcw } from 'react-icons/fi';
import { RangeFilter } from '../common/RangeFilter';

export const TASK_SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'budget_high', label: 'Budget: High to Low' },
  { value: 'budget_low', label: 'Budget: Low to High' },
  { value: 'alphabetical', label: 'Title (A-Z)' },
];

export const TASK_STATUS_OPTIONS = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

export const TaskFilter = ({
  search,
  onSearchChange,
  categoryId,
  onCategoryChange,
  categories = [],
  statusFilter,
  onStatusChange,
  sortBy,
  onSortChange,
  minBudget = '',
  maxBudget = '',
  onMinBudgetChange,
  onMaxBudgetChange,
  hasActiveFilters = false,
  onReset,
}) => {
  return (
    <div className="bg-base-100 rounded-2xl p-5 border border-base-200 shadow-sm space-y-4 mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        {/* Search Input */}
        <div className="sm:col-span-2 lg:col-span-5 relative">
          <label htmlFor="task-search" className="sr-only">Search tasks</label>
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40 w-4 h-4" />
          <input
            id="task-search"
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks by title, skill, category, client or ID..."
            className="input input-sm input-bordered w-full pl-10 rounded-xl bg-base-200/50 focus:bg-base-100 text-xs"
          />
        </div>

        {/* Category Filter */}
        <div className="lg:col-span-3">
          <label htmlFor="task-category" className="sr-only">Category</label>
          <select
            id="task-category"
            value={categoryId || ''}
            onChange={(e) => onCategoryChange(e.target.value ? Number(e.target.value) : null)}
            className="select select-sm select-bordered w-full rounded-xl text-xs bg-base-200/50"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="lg:col-span-2">
          <label htmlFor="task-status" className="sr-only">Status</label>
          <select
            id="task-status"
            value={statusFilter || ''}
            onChange={(e) => onStatusChange(e.target.value || null)}
            className="select select-sm select-bordered w-full rounded-xl text-xs bg-base-200/50 font-medium"
          >
            <option value="">All Statuses</option>
            {TASK_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div className="lg:col-span-2">
          <label htmlFor="task-sort" className="sr-only">Sort by</label>
          <select
            id="task-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="select select-sm select-bordered w-full rounded-xl text-xs bg-base-200/50 font-medium"
          >
            {TASK_SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end gap-3">
        <div className="sm:w-80">
          <RangeFilter
            label="Budget"
            idPrefix="task-budget"
            minValue={minBudget}
            maxValue={maxBudget}
            onMinChange={onMinBudgetChange}
            onMaxChange={onMaxBudgetChange}
          />
        </div>
        <button
          type="button"
          onClick={onReset}
          disabled={!hasActiveFilters}
          className="btn btn-sm btn-ghost rounded-xl text-xs gap-1.5 text-base-content/70 hover:text-error sm:ml-auto"
        >
          <FiRotateCcw className="w-3.5 h-3.5" />
          Reset filters
        </button>
      </div>
    </div>
  );
};
