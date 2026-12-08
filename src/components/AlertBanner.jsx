import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function AlertBanner() {
  const alertItem = (
    <span className="inline-flex items-center gap-2.5 text-lg font-semibold leading-7 text-[#FFFB00] px-8 select-none">
      <AlertTriangle className="w-5 h-5 text-[#FFFB00] flex-shrink-0 stroke-[2.2]" />
      <span>
        $$$ Weekly payouts may be delayed due to global bank security checks. Our team is working with the banks to fix this quickly.
      </span>
    </span>
  );

  return (
    <div className="w-full min-h-[70px] bg-[#FF2600] overflow-hidden flex items-center select-none relative z-40">
      <div className="flex whitespace-nowrap animate-marquee will-change-transform items-center">
        {alertItem}
        {alertItem}
        {alertItem}
        {alertItem}
      </div>
    </div>
  );
}
