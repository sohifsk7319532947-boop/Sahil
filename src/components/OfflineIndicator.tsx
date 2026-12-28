import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-amber-500/40 bg-[#17120A]/95 px-4 py-2.5 text-xs font-medium text-amber-200 shadow-xl backdrop-blur-md whitespace-nowrap"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
      <span>Offline mode · Progress still saves locally</span>
    </div>
  );
}
