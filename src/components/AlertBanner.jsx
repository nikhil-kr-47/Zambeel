import React from 'react';

export default function AlertBanner() {
  const alertItem = (
    <span className="inline-flex items-center gap-2.5 text-lg font-semibold leading-7 text-[#FFFB00] px-8 select-none">
      <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" fill="none">
        <path
          d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
          fill="#FFFB00"
        />
        <path d="M12 9v4" stroke="#FF2600" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="12" cy="16.5" r="1.2" fill="#FF2600" />
      </svg>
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
