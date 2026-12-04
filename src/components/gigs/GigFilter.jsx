import React from 'react';
import { FiSearch, FiRotateCcw } from 'react-icons/fi';
import { RangeFilter } from '../common/RangeFilter';

export const GIG_SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'alphabetical', label: 'Title (A-Z)' },
];

export const GigFilter = ({
  search,
  onSearchChange,
  categoryId,
  onCategoryChange,
  categories = [],
  sortBy,
  onSortChange,
  minPrice = '',
  maxPrice = '',
  onMinPriceChange,
  onMaxPriceChange,
  hasActiveFilters = false,
  onReset,
}) => {
  return (
    <div className="bg-base-100 rounded-2xl p-5 border border-base-200 shadow-sm space-y-4 mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        {/* Search Input */}
        <div className="sm:col-span-2 lg:col-span-5 relative">
          <label htmlFor="gig-search" className="sr-only">Search gigs</label>
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40 w-4 h-4" />
          <input
            id="gig-search"
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by gig title, skill, category or student name..."
            className="input input-sm input-bordered w-full pl-10 rounded-xl bg-base-200/50 focus:bg-base-100 text-xs"
          />
        </div>

        {/* Category Filter */}
        <div className="lg:col-span-3">
          <label htmlFor="gig-category" className="sr-only">Category</label>
          <select
            id="gig-category"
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

        {/* Sort By */}
        <div className="lg:col-span-4">
          <label htmlFor="gig-sort" className="sr-only">Sort by</label>
          <select
            id="gig-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="select select-sm select-bordered w-full rounded-xl text-xs bg-base-200/50 font-medium"
          >
            {GIG_SORT_OPTIONS.map((opt) => (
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
            label="Price"
            idPrefix="gig-price"
            minValue={minPrice}
            maxValue={maxPrice}
            onMinChange={onMinPriceChange}
            onMaxChange={onMaxPriceChange}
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
