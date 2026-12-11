import React, { useState } from 'react';
import { X } from 'lucide-react';

export function BetaBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="banner"
      aria-label="Beta Version Notice"
      className="bg-[#0b1e36] text-white border-b border-amber-500/30 py-1.5 px-4 relative z-50 text-xs shadow-xs"
    >
      <div className="w-full max-w-[1600px] mx-auto flex items-center justify-between sm:justify-center gap-2.5 sm:gap-3 text-center">
        <div className="flex items-center justify-center gap-2 flex-wrap mx-auto">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Beta Version
          </span>
          <span className="text-slate-200 text-xs sm:text-[12.5px] font-medium tracking-tight">
            This is a <strong>Beta Version</strong> — please do not consider it as final.
          </span>
        </div>

        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss banner"
          className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors ml-auto sm:ml-0"
          title="Dismiss"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

