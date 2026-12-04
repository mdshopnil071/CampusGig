import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { tasksApi } from '../../api/tasksApi';
import { categoriesApi } from '../../api/categoriesApi';
import { getErrorMessage } from '../../api/errors';
import { TaskCard } from '../../components/tasks/TaskCard';
import { TaskFilter, TASK_SORT_OPTIONS, TASK_STATUS_OPTIONS } from '../../components/tasks/TaskFilter';
import { ProposalModal } from '../../components/tasks/ProposalModal';
import { isRangeInvalid } from '../../components/common/RangeFilter';
import { Pagination } from '../../components/common/Pagination';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { EmptyState } from '../../components/common/EmptyState';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { readPositiveInt, useUrlParamSetters, useUrlTextParam } from '../../hooks/useUrlFilters';
import { FiLayers, FiPlusCircle, FiAlertTriangle } from 'react-icons/fi';

const PAGE_SIZE = 8;
const SORT_VALUES = TASK_SORT_OPTIONS.map((opt) => opt.value);
const STATUS_VALUES = TASK_STATUS_OPTIONS.map((opt) => opt.value);
const DEFAULT_STATUS = 'open';
const ALL_STATUSES = 'all';

export const BrowseTasks = () => {
  const [searchParams] = useSearchParams();
  const { setParam, setPage, clearAll } = useUrlParamSetters();

  const [searchInput, setSearchInput] = useUrlTextParam('search');
  const [minBudgetInput, setMinBudgetInput] = useUrlTextParam('min_budget');
  const [maxBudgetInput, setMaxBudgetInput] = useUrlTextParam('max_budget');

  const search = searchParams.get('search') || '';
  const minBudget = searchParams.get('min_budget') || '';
  const maxBudget = searchParams.get('max_budget') || '';
  const categoryId = readPositiveInt(searchParams.get('category_id'));
  const sortParam = searchParams.get('sort_by');
  const sortBy = SORT_VALUES.includes(sortParam) ? sortParam : 'newest';
  // The board shows open tasks unless the user picks another status (or "all").
  const statusParam = searchParams.get('status');
  const statusFilter =
    statusParam === ALL_STATUSES ? null : STATUS_VALUES.includes(statusParam) ? statusParam : DEFAULT_STATUS;
  const page = readPositiveInt(searchParams.get('page')) || 1;
  const budgetRangeInvalid = isRangeInvalid(minBudget, maxBudget);
  const hasActiveFilters = searchParams.toString() !== '';

  const [result, setResult] = useState({ items: [], total: 0, pages: 1 });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    categoriesApi
      .getCategories({ size: 100 })
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    // The filter shows its own hint; skip the request until the range is valid.
    if (budgetRangeInvalid) return undefined;

    let cancelled = false;
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await tasksApi.getTasks({
          page,
          size: PAGE_SIZE,
          sort_by: sortBy,
          search,
          category_id: categoryId,
          status_filter: statusFilter,
          min_budget: minBudget,
          max_budget: maxBudget,
        });
        if (cancelled) return;
        if (data.total > 0 && page > data.pages) {
          setPage(data.pages);
          return;
        }
        setResult(data);
      } catch (err) {
        if (!cancelled) setError(getErrorMessage(err, 'Could not load tasks.'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchTasks();
    return () => {
      cancelled = true;
    };
  }, [search, categoryId, statusFilter, minBudget, maxBudget, sortBy, page, budgetRangeInvalid, reloadKey, setPage]);

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const statusLabel = TASK_STATUS_OPTIONS.find((opt) => opt.value === statusFilter)?.label.toLowerCase();
  const firstShown = result.total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastShown = Math.min(page * PAGE_SIZE, result.total);
  const summary = budgetRangeInvalid
    ? 'Fix the range to see results'
    : loading
      ? 'Loading tasks…'
    : result.total === 0
      ? 'No tasks to show'
      : `Showing ${firstShown}–${lastShown} of ${result.total} ${statusLabel ? `${statusLabel} ` : ''}task${result.total === 1 ? '' : 's'}`;

  const renderResults = () => {
    if (budgetRangeInvalid) return null;
    if (loading) return <LoadingSkeleton type="cards" count={6} />;
    if (error) {
      return (
        <EmptyState
          icon={FiAlertTriangle}
          title="Couldn't load tasks"
          description={error}
          actionLabel="Try again"
          onAction={() => setReloadKey((k) => k + 1)}
        />
      );
    }
    if (result.items.length === 0) {
      return (
        <EmptyState
          icon={FiLayers}
          title="No Tasks Found"
          description={
            hasActiveFilters
              ? 'No micro-tasks match these filters. Try a different search, category, status or budget.'
              : 'There are no open micro-tasks right now. Post one to get started!'
          }
          actionLabel={hasActiveFilters ? 'Clear Filters' : undefined}
          onAction={hasActiveFilters ? clearAll : undefined}
        />
      );
    }
    return (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {result.items.map((task) => (
            <TaskCard key={task.id} task={task} onApply={(t) => setSelectedTask(t)} />
          ))}
        </div>
        <Pagination currentPage={page} totalPages={result.pages} onPageChange={handlePageChange} />
      </>
    );
  };

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Micro-Tasks' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-neutral">
            Student Micro-Task Board
          </h1>
          <p className="text-xs text-base-content/70" aria-live="polite">
            {summary}
          </p>
        </div>

        <Link
          to="/tasks/create"
          className="btn btn-primary btn-sm rounded-xl font-bold gap-2 text-white shadow-sm hover:shadow self-start sm:self-auto"
        >
          <FiPlusCircle /> Post a Micro-Task
        </Link>
      </div>

      <TaskFilter
        search={searchInput}
        onSearchChange={setSearchInput}
        categoryId={categoryId}
        onCategoryChange={(c) => setParam('category_id', c)}
        categories={categories}
        statusFilter={statusFilter}
        onStatusChange={(s) => setParam('status', s === DEFAULT_STATUS ? null : s || ALL_STATUSES)}
        sortBy={sortBy}
        onSortChange={(sb) => setParam('sort_by', sb === 'newest' ? null : sb)}
        minBudget={minBudgetInput}
        maxBudget={maxBudgetInput}
        onMinBudgetChange={setMinBudgetInput}
        onMaxBudgetChange={setMaxBudgetInput}
        hasActiveFilters={hasActiveFilters}
        onReset={clearAll}
      />

      {renderResults()}

      {/* Proposal Submission Modal */}
      {selectedTask && (
        <ProposalModal
          isOpen={!!selectedTask}
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onSubmitted={() => setSelectedTask(null)}
        />
      )}
    </div>
  );
};
