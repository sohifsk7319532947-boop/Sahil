import { memo } from 'react';
import { Check } from 'lucide-react';

interface SavingsBoxProps {
  amount: number;
  checked: boolean;
  onToggle: (amount: number) => void;
  anchorId?: string;
}

export const SavingsBox = memo(function SavingsBox({
  amount,
  checked,
  onToggle,
  anchorId,
}: SavingsBoxProps) {
  return (
    <label
      id={anchorId}
      className={`group relative flex min-h-[60px] cursor-pointer select-none flex-col justify-between rounded-xl border p-2.5 transition-[background-color,border-color,transform,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.95] focus-within:ring-2 focus-within:ring-emerald-400 focus-within:ring-offset-2 focus-within:ring-offset-[#060B14] sm:min-h-[64px] sm:p-3 ${
        anchorId ? 'jump-anchor' : ''
      } ${
        checked
          ? 'border-emerald-400/70 bg-gradient-to-br from-emerald-600/95 to-emerald-800/90 text-emerald-50 shadow-[0_6px_18px_-8px_rgba(16,185,129,0.55)] hover:border-emerald-300 hover:from-emerald-500 hover:to-emerald-700'
          : 'border-slate-800/90 bg-[#0C1424] text-slate-100 hover:border-slate-600/90 hover:bg-[#111C31]'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(amount)}
        aria-label={`Day ${amount}, save ${amount} rupees${checked ? ' (completed)' : ''}`}
        className="sr-only"
      />

      {/* Top row: subtle day label + crisp independent checkbox indicator */}
      <div className="flex w-full items-center justify-between gap-1">
        <span
          className={`text-[11px] font-medium leading-none tabular-nums ${
            checked ? 'text-emerald-100/90' : 'text-slate-400 group-hover:text-slate-300'
          }`}
        >
          D{amount}
        </span>

        <span
          aria-hidden="true"
          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-150 ${
            checked
              ? 'border-emerald-200 bg-emerald-100 text-emerald-900'
              : 'border-slate-600/90 bg-[#080E1A] group-hover:border-emerald-400/60'
          }`}
        >
          {checked && <Check className="animate-check-pop h-3 w-3 stroke-[3]" />}
        </span>
      </div>

      {/* Bottom row: prominent INR saving amount */}
      <span
        className={`mt-2 font-mono text-[15px] font-semibold leading-none tracking-tight tabular-nums sm:text-base ${
          checked ? 'text-white' : 'text-slate-100'
        }`}
      >
        ₹{amount}
      </span>
    </label>
  );
});
