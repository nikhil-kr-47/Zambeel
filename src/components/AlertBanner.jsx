import React from 'react';

export default function AlertBanner() {
  const alertItem = (
    <span className="inline-flex items-center gap-2 text-[18.25px] font-semibold leading-7 text-[#FFFB00] px-8 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 flex-shrink-0"
        viewBox="0 0 20 20"
        fill="currentColor"
        style={{ color: 'rgb(255, 251, 0)' }}
      >
        <path
          fillRule="evenodd"
          d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
          clipRule="evenodd"
        />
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
