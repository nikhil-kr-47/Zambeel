import React, { useState } from 'react';
import {
  FeatureGlobeIcon,
  FeatureAccountManagerIcon,
  FeatureTruckIcon,
  FeatureCalendarIcon
} from '../components/ZambeelIcons';
import FlagIcon from '../components/FlagIcon';
import CountryModal from '../components/CountryModal';
import { COUNTRIES } from '../data/mockData';

export default function GetStartedPage({ onNavigateToOrders }) {
  const [selectedCountry, setSelectedCountry] = useState(null);

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* 1. HERO BANNER: Diagonal deep navy -> violet gradient + translucent circle bleeding off top-right */}
      <div className="relative w-full flex flex-col justify-center items-center bg-[linear-gradient(135deg,#251F63_0%,#4C3BCF_55%,#7B5FE0_100%)] text-white py-14 md:py-16 px-6 md:px-12 rounded-2xl overflow-hidden text-center shadow-sm">
        {/* Large translucent circular shape bleeding off top-right corner */}
        <div className="absolute -top-24 -right-16 w-72 h-72 md:w-80 md:h-80 bg-white/10 rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-white mb-3.5 leading-tight">
            Welcome to Zambeel
          </h1>

          <p className="text-sm sm:text-base md:text-[17px] text-white/85 leading-relaxed max-w-xl mx-auto font-normal">
            You just focus on the marketing and we will manage everything from product sourcing to customer delivery.
          </p>
        </div>
      </div>

      {/* 2. SELECT COUNTRY SECTION: Horizontally scrollable row of equal-width flag cards */}
      <section className="pt-2">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <h2 className="text-xl sm:text-2xl md:text-[26px] font-bold text-[#2D2A5C] tracking-tight mb-2">
            Select Country Where You Want To Start
          </h2>
          <p className="text-[#6B7280] text-xs sm:text-sm font-normal">
            Please select country below to see available services
          </p>
        </div>

        {/* Horizontal scrollable flag card row (cut off at right edge on standard viewports) */}
        <div className="flex items-center gap-4 overflow-x-auto pb-3 px-1">
          {COUNTRIES.map((country) => (
            <button
              key={country.id}
              onClick={() => setSelectedCountry(country)}
              title={country.name}
              aria-label={country.name}
              className="group flex-shrink-0 w-[148px] sm:w-[156px] h-[104px] bg-white rounded-xl border border-gray-200/80 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:border-[#4C3BCF] hover:shadow-md transition-all flex items-center justify-center p-4 focus:outline-none focus:ring-2 focus:ring-[#7B5FE0] active:scale-[0.98] cursor-pointer"
            >
              <FlagIcon
                country={country.id}
                className="w-[74px] h-[50px] rounded-md shadow-2xs group-hover:scale-105 transition-transform duration-200 overflow-hidden border border-gray-100"
              />
            </button>
          ))}
        </div>
      </section>

      {/* 3. WHY CHOOSE ZAMBEEL? (4 Feature Cards) */}
      <section className="bg-white rounded-2xl p-6 md:p-10 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-xl sm:text-2xl md:text-[26px] font-bold text-[#2D2A5C] tracking-tight mb-2">
            Why Choose Zambeel?
          </h2>
          <p className="text-[#6B7280] text-xs sm:text-sm md:text-base font-normal max-w-2xl mx-auto">
            Start your Ecommerce business from Anywhere in the world without business registration
          </p>
        </div>

        {/* 4 Feature Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7 items-start">
          {/* Card 1: 9 countries */}
          <div className="flex flex-col items-center text-center p-3 rounded-2xl hover:bg-gray-50/70 transition-all group">
            <div className="w-20 h-20 rounded-full bg-[#EEF2FF] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-2xs">
              <FeatureGlobeIcon className="w-10 h-10 text-[#4C3BCF]" />
            </div>
            <h3 className="font-semibold text-base sm:text-lg text-[#2D2A5C] mb-2">
              9 countries, One Platform
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed font-normal">
              Operate across UAE, KSA, Qatar, Kuwait, Iraq, Oman, Bahrain, Pakistan and USA from a single platform
            </p>
          </div>

          {/* Card 2: Dedicated account manager */}
          <div className="flex flex-col items-center text-center p-3 rounded-2xl hover:bg-gray-50/70 transition-all group">
            <div className="w-20 h-20 rounded-full bg-[#EEF2FF] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-2xs">
              <FeatureAccountManagerIcon className="w-10 h-10 text-[#4C3BCF]" fillTie="#EEF2FF" />
            </div>
            <h3 className="font-semibold text-base sm:text-lg text-[#2D2A5C] mb-2">
              Dedicated account manager for everyone
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed font-normal">
              Personal support from your own account manager to help you grow
            </p>
          </div>

          {/* Card 3: 80% delivery ratio */}
          <div className="flex flex-col items-center text-center p-3 rounded-2xl hover:bg-gray-50/70 transition-all group">
            <div className="w-20 h-20 rounded-full bg-[#EEF2FF] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-2xs">
              <FeatureTruckIcon className="w-10 h-10 text-[#4C3BCF]" />
            </div>
            <h3 className="font-semibold text-base sm:text-lg text-[#2D2A5C] mb-2">
              80% delivery ratio on COD
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed font-normal">
              Industry-leading delivery success rate for cash on delivery orders
            </p>
          </div>

          {/* Card 4: Weekly payments */}
          <div className="flex flex-col items-center text-center p-3 rounded-2xl hover:bg-gray-50/70 transition-all group">
            <div className="w-20 h-20 rounded-full bg-[#EEF2FF] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-2xs">
              <FeatureCalendarIcon className="w-10 h-10 text-[#4C3BCF]" />
            </div>
            <h3 className="font-semibold text-base sm:text-lg text-[#2D2A5C] mb-2">
              Weekly payments guaranteed
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed font-normal">
              Get your profits every week in any bank account around the world
            </p>
          </div>
        </div>
      </section>

      {/* Modal for detailed country view */}
      {selectedCountry && (
        <CountryModal
          country={selectedCountry}
          onClose={() => setSelectedCountry(null)}
          onSelect={(c) => {
            alert(`Selected ${c.name}! Country fulfillment rules applied.`);
            onNavigateToOrders();
          }}
        />
      )}
    </div>
  );
}
