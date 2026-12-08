import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function AlertBanner() {
  const alertItem = (
    <span className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-white tracking-wide mx-10 select-none">
      <AlertTriangle className="w-4 h-4 text-white flex-shrink-0 stroke-[2.2]" />
      <span>
        $$$ Weekly payouts may be delayed due to global bank security checks. Our team is working with the banks to fix this quickly.
      </span>
    </span>
  );

  return (
    <div className="w-full bg-[#E8372B] border-t-[3px] border-[#1E1B3A] overflow-hidden select-none relative z-40 shadow-xs">
      <div className="h-9 sm:h-10 flex items-center">
        <div className="flex whitespace-nowrap animate-marquee will-change-transform items-center">
          {alertItem}
          {alertItem}
          {alertItem}
          {alertItem}
        </div>
      </div>
    </div>
  );
}
