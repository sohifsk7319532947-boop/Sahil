import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, SearchX } from 'lucide-react';
import { CelebrationModal } from './components/CelebrationModal';
import { Dashboard } from './components/Dashboard';
import { FilterToolbar } from './components/FilterToolbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ResetModal } from './components/ResetModal';
import { SavingsBox } from './components/SavingsBox';
import {
  calculateStats,
  DAYS,
  formatINR,
  loadSavedDays,
  saveSavedDays,
  TOTAL_DAYS,
  TOTAL_TARGET,
  type FilterMode,
} from './lib/savings';

const ANCHOR_DAYS = new Set([1, 101, 201, 301]);

export default function App() {
  const [savedDays, setSavedDays] = useState<Set<number>>(() => loadSavedDays());
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [showResetModal, setShowResetModal] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const prevCompletedRef = useRef<number>(savedDays.size);

  // Persist every change automatically to localStorage
  useEffect(() => {
    saveSavedDays(savedDays);
  }, [savedDays]);

  const stats = useMemo(() => calculateStats(savedDays), [savedDays]);

  // Trigger celebration only when crossing from incomplete to all 365 completed
  useEffect(() => {
    if (prevCompletedRef.current < TOTAL_DAYS && savedDays.size === TOTAL_DAYS) {
      setShowCelebration(true);
    }
    prevCompletedRef.current = savedDays.size;
  }, [savedDays.size]);

  const handleToggleDay = useCallback((amount: number) => {
    setSavedDays((prev) => {
      const next = new Set(prev);
      if (next.has(amount)) {
        next.delete(amount);
      } else {
        next.add(amount);
      }
      return next;
    });
  }, []);

  const handleResetConfirm = useCallback(() => {
    setSavedDays(new Set<number>());
    setShowResetModal(false);
    setShowCelebration(false);
    if (filterMode === 'completed') {
      setFilterMode('all');
    }
  }, [filterMode]);

  const handleJumpToDay = useCallback((day: number) => {
    const el = document.getElementById(`day-${day}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const visibleDays = useMemo(() => {
    const cleanedQuery = searchQuery.trim().replace(/[₹,\s]/g, '');

    return DAYS.filter((day) => {
      if (filterMode === 'completed' && !savedDays.has(day)) {
        return false;
      }
      if (filterMode === 'remaining' && savedDays.has(day)) {
        return false;
      }
      if (cleanedQuery && !String(day).includes(cleanedQuery)) {
        return false;
      }
      return true;
    });
  }, [filterMode, savedDays, searchQuery]);

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setFilterMode('all');
  }, []);

  return (
    <div className="min-h-dvh flex flex-col bg-[#060B14] text-slate-100">
      {/* Compact Sticky Top Bar (56px, well under 15% mobile sticky cap) */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#060B14]/85 backdrop-blur-md safe-top">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg"
          >
            <img
              src="/icon.svg"
              alt=""
              width="28"
              height="28"
              className="h-7 w-7 rounded-lg shrink-0"
            />
            <span>365 Money Saver</span>
          </a>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0C1424] px-3 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset All</span>
            </button>
          </div>
        </div>
      </header>

      <main
        id="top"
        className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 safe-bottom"
      >
        {/* Live Savings Dashboard */}
        <Dashboard stats={stats} onOpenCelebration={() => setShowCelebration(true)} />

        {/* Search & Filter Controls */}
        <div className="pt-1">
          <FilterToolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filterMode={filterMode}
            onFilterChange={setFilterMode}
            completedCount={stats.completedCount}
            remainingCount={stats.remainingCount}
            visibleCount={visibleDays.length}
            onJumpToDay={handleJumpToDay}
          />
        </div>

        {/* 365 Sequential Saving Boxes Grid */}
        <section aria-label="365 days saving grid">
          {visibleDays.length > 0 ? (
            <div
              className="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-2.5 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12"
              data-testid="savings-grid"
            >
              {visibleDays.map((day) => (
                <SavingsBox
                  key={day}
                  amount={day}
                  checked={savedDays.has(day)}
                  onToggle={handleToggleDay}
                  anchorId={ANCHOR_DAYS.has(day) ? `day-${day}` : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800/80 bg-[#0C1424] px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/80 text-slate-400">
                <SearchX className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-slate-100">
                {searchQuery.trim()
                  ? 'No matching amount found'
                  : filterMode === 'completed'
                    ? 'No completed boxes yet'
                    : 'Every box is completed'}
              </h2>
              <p className="mt-1.5 max-w-xs text-sm text-slate-400">
                {searchQuery.trim()
                  ? `No box matches "${searchQuery.trim()}" in the current filter. Try a number between 1 and 365.`
                  : filterMode === 'completed'
                    ? 'Tap any dark box in the All tab to mark your first saving.'
                    : `Congratulations — you saved the entire ${formatINR(TOTAL_TARGET)} target.`}
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-5 min-h-[42px] rounded-xl bg-emerald-500 px-4 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 cursor-pointer whitespace-nowrap shrink-0"
              >
                Show All 365 Boxes
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-slate-800/70 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <span>365 Money Saver · ₹1 to ₹365 ({formatINR(TOTAL_TARGET)} target)</span>
          <span>Progress auto-saves on this device · Works offline</span>
        </div>
      </footer>

      <ResetModal
        open={showResetModal}
        savedAmount={stats.totalSaved}
        completedCount={stats.completedCount}
        onCancel={() => setShowResetModal(false)}
        onConfirm={handleResetConfirm}
      />

      <CelebrationModal
        open={showCelebration}
        onClose={() => setShowCelebration(false)}
        onReset={() => setShowResetModal(true)}
      />

      <OfflineIndicator />
    </div>
  );
}
