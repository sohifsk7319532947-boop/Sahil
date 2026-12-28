export const TOTAL_DAYS = 365;
export const TOTAL_TARGET = (TOTAL_DAYS * (TOTAL_DAYS + 1)) / 2; // 66,795
export const STORAGE_KEY = 'money-saver-365-checked-v1';

export const DAYS: readonly number[] = Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1);

export type FilterMode = 'all' | 'completed' | 'remaining';

export interface SavingsStats {
  totalTarget: number;
  totalSaved: number;
  remainingAmount: number;
  completedCount: number;
  remainingCount: number;
  progressPercent: number;
  isComplete: boolean;
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return `₹${inrFormatter.format(amount)}`;
}

export function loadSavedDays(): Set<number> {
  if (typeof window === 'undefined') {
    return new Set<number>();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return new Set<number>();
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return new Set<number>();
    }

    const valid = new Set<number>();
    for (const item of parsed) {
      if (typeof item === 'number' && Number.isInteger(item) && item >= 1 && item <= TOTAL_DAYS) {
        valid.add(item);
      }
    }
    return valid;
  } catch {
    return new Set<number>();
  }
}

export function saveSavedDays(saved: Set<number>): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const sorted = Array.from(saved).sort((a, b) => a - b);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sorted));
  } catch {
    // Storage quota or privacy mode fallback: keep app state working in memory
  }
}

export function calculateStats(saved: Set<number>): SavingsStats {
  let totalSaved = 0;
  for (const amount of saved) {
    totalSaved += amount;
  }

  const completedCount = saved.size;
  const remainingCount = TOTAL_DAYS - completedCount;
  const remainingAmount = TOTAL_TARGET - totalSaved;
  const progressPercent = (totalSaved / TOTAL_TARGET) * 100;

  return {
    totalTarget: TOTAL_TARGET,
    totalSaved,
    remainingAmount,
    completedCount,
    remainingCount,
    progressPercent,
    isComplete: completedCount === TOTAL_DAYS,
  };
}
