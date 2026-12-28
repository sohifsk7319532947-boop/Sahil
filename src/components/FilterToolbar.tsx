import { Search, X, EyeOff } from 'lucide-react';
import { TOTAL_DAYS, type FilterMode } from '../lib/savings';

interface FilterToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filterMode: FilterMode;
  onFilterChange: (mode: FilterMode) => void;
  completedCount: number;
  remainingCount: number;
  visibleCount: number;
  onJumpToDay: (day: number) => void;
}

const JUMP_RANGES = [
  { label: '1–100', day: 1 },
  { label: '101–200', day: 101 },
  { label: '201–300', day: 201 },
  { label: '301–365', day: 301 },
];

export function FilterToolbar({
  searchQuery,
  onSearchChange,
  filterMode,
  onFilterChange,
  completedCount,
  remainingCount,
  visibleCount,
  onJumpToDay,
}: FilterToolbarProps) {
  const isUncheckedOnly = filterMode === 'remaining';

  const handleToggleUncheckedOnly = () => {
    onFilterChange(isUncheckedOnly ? 'all' : 'remaining');
  };

  return (
    <section aria-label="Search and filters" className="space-y-3">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* Search Box */}
        <div className="relative w-full md:max-w-xs">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            inputMode="numeric"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Find amount (e.g. 150)"
            aria-label="Search saving amount"
            className="h-11 w-full rounded-xl border border-slate-800/90 bg-[#0C1424] pl-10 pr-10 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-emerald-500/70 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filter Segmented Control + Dedicated Unchecked Only Button */}
        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
          <div
            role="tablist"
            aria-label="Filter saving boxes"
            className="flex flex-1 items-center gap-1 rounded-xl border border-slate-800/90 bg-[#0C1424] p-1 sm:flex-initial"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filterMode === 'all'}
              onClick={() => onFilterChange('all')}
              className={`min-h-[36px] flex-1 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:flex-initial ${
                filterMode === 'all'
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterMode === 'completed'}
              onClick={() => onFilterChange('completed')}
              className={`min-h-[36px] flex-1 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:flex-initial ${
                filterMode === 'completed'
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              Completed ({completedCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterMode === 'remaining'}
              onClick={() => onFilterChange('remaining')}
              className={`min-h-[36px] flex-1 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:flex-initial ${
                filterMode === 'remaining'
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              Remaining ({remainingCount})
            </button>
          </div>

          <button
            type="button"
            aria-pressed={isUncheckedOnly}
            onClick={handleToggleUncheckedOnly}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              isUncheckedOnly
                ? 'border-emerald-400/70 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-800/90 bg-[#0C1424] text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unchecked Only</span>
          </button>
        </div>
      </div>

      {/* Quiet metadata bar: unboxed showing count + quick jump links */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 text-xs text-slate-400">
        <span className="tabular-nums">
          Showing {visibleCount} of {TOTAL_DAYS} boxes
          {filterMode === 'remaining' && ' · Unchecked only'}
          {filterMode === 'completed' && ' · Completed only'}
          {searchQuery.trim() && ` · Matching "${searchQuery.trim()}"`}
        </span>

        {!searchQuery.trim() && filterMode === 'all' && (
          <nav aria-label="Jump to day range" className="flex items-center gap-2">
            <span className="text-slate-500">Jump:</span>
            {JUMP_RANGES.map((range, idx) => (
              <span key={range.day} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true" className="text-slate-700">·</span>}
                <button
                  type="button"
                  onClick={() => onJumpToDay(range.day)}
                  className="font-mono text-xs text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:text-emerald-400 cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                >
                  {range.label}
                </button>
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
