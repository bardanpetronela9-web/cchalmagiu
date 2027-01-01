import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-md bg-[var(--footer-bg)] text-[#FAF8F3] border border-[#DFBA73]/40 px-3.5 py-2 text-xs font-medium shadow-md"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#DFBA73]" aria-hidden="true" />
      <span>Mod offline — afișăm conținutul salvat.</span>
    </div>
  );
}
