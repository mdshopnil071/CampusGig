import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { gigsApi } from '../../api/gigsApi';
import { categoriesApi } from '../../api/categoriesApi';
import { getErrorMessage } from '../../api/errors';
import { GigCard } from '../../components/gigs/GigCard';
import { GigFilter, GIG_SORT_OPTIONS } from '../../components/gigs/GigFilter';
import { isRangeInvalid } from '../../components/common/RangeFilter';
import { Pagination } from '../../components/common/Pagination';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { EmptyState } from '../../components/common/EmptyState';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { SkillMatcherModal } from '../../components/matching/SkillMatcherModal';
import { readPositiveInt, useUrlParamSetters, useUrlTextParam } from '../../hooks/useUrlFilters';
import { FiBriefcase, FiAlertTriangle } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

const PAGE_SIZE = 9;
const SORT_VALUES = GIG_SORT_OPTIONS.map((opt) => opt.value);

export const BrowseGigs = () => {
  const [searchParams] = useSearchParams();
  const { setParam, setPage, clearAll } = useUrlParamSetters();

  // Text boxes update the URL once typing pauses; everything else updates it immediately.
  const [searchInput, setSearchInput] = useUrlTextParam('search');
  const [minPriceInput, setMinPriceInput] = useUrlTextParam('min_price');
  const [maxPriceInput, setMaxPriceInput] = useUrlTextParam('max_price');

  const search = searchParams.get('search') || '';
  const minPrice = searchParams.get('min_price') || '';
  const maxPrice = searchParams.get('max_price') || '';
  const categoryId = readPositiveInt(searchParams.get('category_id'));
  const sortParam = searchParams.get('sort_by');
  const sortBy = SORT_VALUES.includes(sortParam) ? sortParam : 'newest';
  const page = readPositiveInt(searchParams.get('page')) || 1;
  const priceRangeInvalid = isRangeInvalid(minPrice, maxPrice);
  const hasActiveFilters = searchParams.toString() !== '';

  const [result, setResult] = useState({ items: [], total: 0, pages: 1 });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [matcherOpen, setMatcherOpen] = useState(false);

  useEffect(() => {
    categoriesApi
      .getCategories({ size: 100 })
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    // The filter shows its own hint; skip the request until the range is valid.
    if (priceRangeInvalid) return undefined;

    let cancelled = false;
    const fetchGigs = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await gigsApi.getGigs({
          page,
          size: PAGE_SIZE,
          sort_by: sortBy,
          search,
          category_id: categoryId,
          min_price: minPrice,
          max_price: maxPrice,
        });
        if (cancelled) return;
        // A page number past the end (e.g. after filtering) jumps to the last page.
        if (data.total > 0 && page > data.pages) {
          setPage(data.pages);
          return;
        }
        setResult(data);
      } catch (err) {
        if (!cancelled) setError(getErrorMessage(err, 'Could not load gigs.'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchGigs();
    return () => {
      cancelled = true;
    };
  }, [search, categoryId, minPrice, maxPrice, sortBy, page, priceRangeInvalid, reloadKey, setPage]);

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const firstShown = result.total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastShown = Math.min(page * PAGE_SIZE, result.total);

  const renderResults = () => {
    if (priceRangeInvalid) return null;
    if (loading) return <LoadingSkeleton type="cards" count={PAGE_SIZE} />;
    if (error) {
      return (
        <EmptyState
          icon={FiAlertTriangle}
          title="Couldn't load gigs"
          description={error}
          actionLabel="Try again"
          onAction={() => setReloadKey((k) => k + 1)}
        />
      );
    }
    if (result.items.length === 0) {
      return (
        <EmptyState
          icon={FiBriefcase}
          title="No Gigs Found"
          description={
            hasActiveFilters
              ? 'No gigs match these filters. Try a different search, category or price range.'
              : 'No gigs have been posted yet.'
          }
          actionLabel={hasActiveFilters ? 'Clear Filters' : undefined}
          onAction={hasActiveFilters ? clearAll : undefined}
        />
      );
    }
    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {result.items.map((gig) => (
            <GigCard key={gig.id} gig={gig} />
          ))}
        </div>
        <Pagination currentPage={page} totalPages={result.pages} onPageChange={handlePageChange} />
      </>
    );
  };

  const summary = priceRangeInvalid
    ? 'Fix the range to see results'
    : loading
      ? 'Loading gigs…'
    : result.total === 0
      ? 'No gigs to show'
      : `Showing ${firstShown}–${lastShown} of ${result.total} gig${result.total === 1 ? '' : 's'}`;

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Browse Gigs' }]} />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-neutral">
            Explore Campus Services & Gigs
          </h1>
          <p className="text-xs text-base-content/70" aria-live="polite">
            {summary}
          </p>
        </div>

        <button
          onClick={() => setMatcherOpen(true)}
          className="btn btn-accent btn-sm rounded-xl font-bold gap-1.5 shadow-sm hover:shadow text-neutral self-start sm:self-auto"
        >
          <HiSparkles /> Smart Matcher
        </button>
      </div>

      {/* Filter Bar */}
      <GigFilter
        search={searchInput}
        onSearchChange={setSearchInput}
        categoryId={categoryId}
        onCategoryChange={(val) => setParam('category_id', val)}
        categories={categories}
        sortBy={sortBy}
        onSortChange={(val) => setParam('sort_by', val === 'newest' ? null : val)}
        minPrice={minPriceInput}
        maxPrice={maxPriceInput}
        onMinPriceChange={setMinPriceInput}
        onMaxPriceChange={setMaxPriceInput}
        hasActiveFilters={hasActiveFilters}
        onReset={clearAll}
      />

      {renderResults()}

      {/* Skill Matcher Modal */}
      <SkillMatcherModal
        isOpen={matcherOpen}
        onClose={() => setMatcherOpen(false)}
        gigs={result.items}
      />
    </div>
  );
};
