import { Award } from 'lucide-react';
import { formatINR, TOTAL_DAYS, type SavingsStats } from '../lib/savings';

interface DashboardProps {
  stats: SavingsStats;
  onOpenCelebration: () => void;
}

export function Dashboard({ stats, onOpenCelebration }: DashboardProps) {
  const progressRatio = Math.min(1, Math.max(0, stats.progressPercent / 100));
  const formattedPercent =
    stats.progressPercent === 0
      ? '0%'
      : stats.progressPercent === 100
        ? '100%'
        : `${stats.progressPercent.toFixed(stats.progressPercent < 10 ? 2 : 1)}%`;

  // Circular mini ring metrics (radius 28, circumference = 2 * pi * 28 ≈ 175.93)
  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progressRatio);

  return (
    <section aria-label="Savings dashboard" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Primary Hero Anchor: Total Saved + Animated Progress Bar */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0C1424] p-6 sm:p-7 lg:col-span-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-emerald-500/12 blur-3xl"
        />

        <div className="relative flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-400">Total Saved Amount</p>
            <div className="mt-1.5 flex items-baseline gap-2.5 flex-wrap">
              <span
                className="font-mono text-4xl font-bold tracking-tight text-slate-50 tabular-nums sm:text-5xl"
                data-testid="total-saved"
              >
                {formatINR(stats.totalSaved)}
              </span>
              <span className="font-mono text-sm text-slate-400 tabular-nums">
                of {formatINR(stats.totalTarget)}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
              <span className="tabular-nums">{stats.completedCount} of {TOTAL_DAYS} days saved</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{stats.remainingCount} remaining</span>
            </div>
          </div>

          {/* Crisp SVG Progress Ring */}
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-[72px] sm:w-[72px]">
            <svg
              className="h-full w-full -rotate-90"
              viewBox="0 0 64 64"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="32"
                r={ringRadius}
                fill="none"
                stroke="#162238"
                strokeWidth="5"
              />
              <circle
                cx="32"
                cy="32"
                r={ringRadius}
                fill="none"
                stroke="#10B981"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-[stroke-dashoffset] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </svg>
            <span className="absolute font-mono text-[11px] font-semibold text-emerald-300 tabular-nums sm:text-xs">
              {stats.progressPercent >= 10 || stats.progressPercent === 0
                ? `${Math.round(stats.progressPercent)}%`
                : `${stats.progressPercent.toFixed(1)}%`}
            </span>
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="relative mt-6">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">Saving Progress</span>
            <span className="font-mono font-semibold text-emerald-400 tabular-nums" data-testid="progress-percent">
              {formattedPercent}
            </span>
          </div>
          <div
            className="relative h-3 w-full overflow-hidden rounded-full bg-[#152036]"
            role="progressbar"
            aria-label="Saving progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Number(stats.progressPercent.toFixed(1))}
          >
            <div
              className="relative h-full w-full origin-left overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
              style={{ transform: `scaleX(${progressRatio})` }}
            >
              {progressRatio > 0 && (
                <div
                  aria-hidden="true"
                  className="progress-sheen absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
              )}
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono tabular-nums">₹0</span>
            {stats.isComplete ? (
              <button
                type="button"
                onClick={onOpenCelebration}
                className="inline-flex items-center gap-1.5 font-medium text-emerald-400 transition-colors hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Target reached · View celebration
              </button>
            ) : (
              <span className="font-mono tabular-nums">
                {formatINR(stats.remainingAmount)} left to go
              </span>
            )}
            <span className="font-mono tabular-nums">{formatINR(stats.totalTarget)}</span>
          </div>
        </div>
      </div>

      {/* 2x2 Hairline-Divided Stat Grid (single-level surface, no nested card soup) */}
      <div className="grid grid-cols-2 divide-x divide-y divide-slate-800/80 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0C1424] lg:col-span-5">
        <div className="flex flex-col justify-between p-5 sm:p-6">
          <p className="text-xs font-medium text-slate-400">Total Target</p>
          <p className="mt-3 font-mono text-2xl font-bold tracking-tight text-slate-100 tabular-nums sm:text-[26px]">
            {formatINR(stats.totalTarget)}
          </p>
          <p className="mt-1.5 text-xs text-slate-400 tabular-nums">₹1 to ₹365 total</p>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6">
          <p className="text-xs font-medium text-slate-400">Remaining Amount</p>
          <p
            className="mt-3 font-mono text-2xl font-bold tracking-tight text-slate-100 tabular-nums sm:text-[26px]"
            data-testid="remaining-amount"
          >
            {formatINR(stats.remainingAmount)}
          </p>
          <p className="mt-1.5 text-xs text-slate-400 tabular-nums">
            {stats.isComplete ? 'All saved' : 'Left to save'}
          </p>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6">
          <p className="text-xs font-medium text-slate-400">Completed Boxes</p>
          <p
            className="mt-3 font-mono text-2xl font-bold tracking-tight text-emerald-400 tabular-nums sm:text-[26px]"
            data-testid="completed-count"
          >
            {stats.completedCount}
          </p>
          <p className="mt-1.5 text-xs text-slate-400 tabular-nums">out of {TOTAL_DAYS} boxes</p>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6">
          <p className="text-xs font-medium text-slate-400">Remaining Boxes</p>
          <p
            className="mt-3 font-mono text-2xl font-bold tracking-tight text-slate-100 tabular-nums sm:text-[26px]"
            data-testid="remaining-count"
          >
            {stats.remainingCount}
          </p>
          <p className="mt-1.5 text-xs text-slate-400 tabular-nums">
            {stats.remainingCount === 0 ? 'Challenge finished' : 'Unchecked days'}
          </p>
        </div>
      </div>
    </section>
  );
}
