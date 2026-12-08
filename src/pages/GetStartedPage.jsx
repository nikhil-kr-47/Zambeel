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
    <div className="max-w-7xl mx-auto w-full pb-16 animate-in fade-in duration-300">
      {/* 1. HERO BANNER: from-blue-900 to-purple-900, py-[68px], rounded-[9px] */}
      <div className="relative w-full bg-gradient-to-r from-blue-900 to-purple-900 text-white py-[68px] px-6 rounded-[9px] overflow-hidden text-center">
        {/* Translucent circular shape bleeding off top-right corner */}
        <div className="w-44 h-44 lg:w-56 lg:h-56 bg-white opacity-10 rounded-full absolute top-0 right-0 translate-x-1/3 -translate-y-1/2 pointer-events-none" />

        <div className="relative z-10 mx-auto">
          <h1 className="text-4xl md:text-[50px] font-bold leading-tight text-white mb-5">
            Welcome to Zambeel
          </h1>

          <p className="text-lg md:text-xl font-normal leading-relaxed max-w-3xl mx-auto text-gray-200">
            You just focus on the marketing and we will manage everything from product sourcing to customer delivery.
          </p>
        </div>
      </div>

      {/* 2. SELECT COUNTRY SECTION */}
      <section className="py-16 px-4 bg-white">
        <div className="border border-[#e0e6eb] p-8 rounded-[24px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight mb-4">
              Select Country Where You Want To Start
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-7">
              Please select country below to see available services
            </p>
          </div>

          {/* 7-column grid on xl (2 rows for 9 countries) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 mb-8">
            {COUNTRIES.map((country) => (
              <button
                key={country.id}
                onClick={() => setSelectedCountry(country)}
                className="group bg-white rounded-[24px] p-4 h-[160px] border-2 border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center text-center focus:outline-none focus:ring-2 focus:ring-purple-400 active:scale-[0.98] cursor-pointer"
              >
                <div className="mb-2 flex items-center justify-center h-24">
                  <FlagIcon
                    country={country.id}
                    className="w-[84px] h-[58px] rounded-lg overflow-hidden group-hover:scale-105 transition-transform duration-200"
                  />
                </div>

                <h3 className="text-sm font-semibold text-gray-800 group-hover:text-purple-700 transition-colors leading-5">
                  {country.name}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE ZAMBEEL? (4 Feature Cards) */}
      <section className="pb-16 px-4 bg-white">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight mb-4">
            Why Choose Zambeel?
          </h2>
          <p className="text-gray-600 text-lg font-normal max-w-2xl mx-auto">
            Start your Ecommerce business from Anywhere in the world without business registration
          </p>
        </div>

        {/* 4 Feature Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {/* Card 1: 9 countries */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#635BFF] group-hover:scale-110 transition-all duration-300">
              <FeatureGlobeIcon className="w-[70px] h-[70px] text-[#635BFF] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="font-bold text-lg leading-snug tracking-tight text-gray-800 mb-3">
              9 countries, One Platform
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-normal">
              Operate across UAE, KSA, Qatar, Kuwait, Iraq, Oman, Bahrain, Pakistan and USA from a single platform
            </p>
          </div>

          {/* Card 2: Dedicated account manager */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#635BFF] group-hover:scale-110 transition-all duration-300">
              <FeatureAccountManagerIcon className="w-[70px] h-[70px] text-[#635BFF] group-hover:text-white transition-colors duration-300" fillTie="#F3F4F6" />
            </div>
            <h3 className="font-bold text-lg leading-snug tracking-tight text-gray-800 mb-3">
              Dedicated account<br />manager for everyone
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-normal">
              Personal support from your own account manager to help you grow
            </p>
          </div>

          {/* Card 3: 80% delivery ratio */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#635BFF] group-hover:scale-110 transition-all duration-300">
              <FeatureTruckIcon className="w-[70px] h-[70px] text-[#635BFF] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="font-bold text-lg leading-snug tracking-tight text-gray-800 mb-3">
              80% delivery ratio on COD
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-normal">
              Industry-leading delivery success rate for cash on delivery orders
            </p>
          </div>

          {/* Card 4: Weekly payments */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#635BFF] group-hover:scale-110 transition-all duration-300">
              <FeatureCalendarIcon className="w-[70px] h-[70px] text-[#635BFF] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="font-bold text-lg leading-snug tracking-tight text-gray-800 mb-3">
              Weekly payments guaranteed
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-normal">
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
