import { useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatINR } from '../lib/savings';

interface ResetModalProps {
  open: boolean;
  savedAmount: number;
  completedCount: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetModal({
  open,
  savedAmount,
  completedCount,
  onCancel,
  onConfirm,
}: ResetModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      aria-describedby="reset-modal-desc"
      onClick={onCancel}
    >
      <div
        className="animate-modal-enter w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0C1424] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/12 text-rose-400">
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
        </div>

        <h2
          id="reset-modal-title"
          className="mt-4 text-lg font-semibold tracking-tight text-slate-50"
        >
          Reset all progress?
        </h2>
        <p id="reset-modal-desc" className="mt-2 text-sm leading-relaxed text-slate-400">
          {completedCount > 0 ? (
            <>
              This will uncheck <span className="font-mono font-medium text-slate-200 tabular-nums">{completedCount}</span>{' '}
              completed {completedCount === 1 ? 'box' : 'boxes'} and clear{' '}
              <span className="font-mono font-medium text-slate-200 tabular-nums">{formatINR(savedAmount)}</span>{' '}
              from your saved total. This action cannot be undone.
            </>
          ) : (
            'All 365 boxes are currently unchecked. Resetting will keep everything at ₹0.'
          )}
        </p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-xl border border-slate-700/80 bg-transparent px-4 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer whitespace-nowrap shrink-0"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-rose-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer whitespace-nowrap shrink-0"
          >
            Reset All
          </button>
        </div>
      </div>
    </div>
  );
}
