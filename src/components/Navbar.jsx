import React, { useState } from 'react';
import { Globe, Bell, ChevronDown, User, Check, Shield, Settings, Users, Star, X, Copy } from 'lucide-react';
import ZambeelLogo from './ZambeelLogo';
import { USERS } from '../data/mockData';

export default function Navbar({ currentUser, onSelectUser, setActivePage }) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('ar');
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [affiliateModalOpen, setAffiliateModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const referralLink = `https://portal.zambeel.sbs/ref/${currentUser?.id || 'merchant'}`;

  const handleCopyReferral = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(referralLink);
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <>
      <header className="sticky top-0 z-20 bg-white h-20 px-4 flex items-center justify-between relative shadow-[0px_2px_4px_-1px_rgba(175,182,201,0.2)]">
        {/* Left spacer so center stays perfectly balanced */}
        <div className="w-10"></div>

        {/* Center: Zambeel Logo (152px x 48px) */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
          <button
            onClick={() => setActivePage('get-started')}
            className="focus:outline-none transition-transform hover:scale-[1.01] cursor-pointer"
          >
            <ZambeelLogo className="h-12" />
          </button>
        </div>

        {/* Right Controls: Language, Notifications, Affiliate Program, User Avatar */}
        <div className="flex items-center gap-4 ml-auto">
          {/* 1. Language Selector Pill */}
          <div className="relative">
            <button
              onClick={() => {
                setLangMenuOpen(!langMenuOpen);
                setNotifMenuOpen(false);
                setProfileMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#EEF0FF] hover:bg-[#E4E7FF] text-[#4C46E0] text-sm font-semibold transition-all shadow-[0_6px_24.2px_-10px_rgba(41,52,61,0.22)] cursor-pointer"
            >
              <Globe className="w-[18px] h-[18px]" />
              <span>{selectedLang === 'ar' ? 'اللغة' : 'English'}</span>
              <ChevronDown className={`w-4 h-4 text-[#4C46E0] transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-30 text-xs">
                <button
                  onClick={() => { setSelectedLang('ar'); setLangMenuOpen(false); }}
                  className={`w-full px-3 py-2 flex items-center justify-between hover:bg-purple-50 text-gray-800 font-medium cursor-pointer ${selectedLang === 'ar' ? 'bg-purple-50/70 text-purple-700 font-bold' : ''}`}
                >
                  <span>العربية (اللغة)</span>
                  {selectedLang === 'ar' && <Check className="w-3.5 h-3.5 text-purple-600" />}
                </button>
                <button
                  onClick={() => { setSelectedLang('en'); setLangMenuOpen(false); }}
                  className={`w-full px-3 py-2 flex items-center justify-between hover:bg-purple-50 text-gray-800 font-medium cursor-pointer ${selectedLang === 'en' ? 'bg-purple-50/70 text-purple-700 font-bold' : ''}`}
                >
                  <span>English</span>
                  {selectedLang === 'en' && <Check className="w-3.5 h-3.5 text-purple-600" />}
                </button>
              </div>
            )}
          </div>

          {/* 2. Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setNotifMenuOpen(!notifMenuOpen);
                setLangMenuOpen(false);
                setProfileMenuOpen(false);
              }}
              className="w-10 h-10 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors flex items-center justify-center relative cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-[22px] h-[22px] text-gray-600 stroke-[1.8]" />
            </button>

            {notifMenuOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 z-30">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <span className="font-semibold text-xs text-gray-800">Notifications</span>
                  <span className="text-[11px] text-purple-600 font-medium cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="py-2 space-y-2">
                  <div className="p-2 rounded-xl bg-purple-50/60 border border-purple-100/80 text-xs">
                    <div className="font-semibold text-gray-900">Payouts Security Notice</div>
                    <p className="text-[11px] text-gray-600 mt-0.5">Weekly payouts may be delayed due to global bank security checks.</p>
                    <span className="text-[10px] text-gray-400 mt-1 block">15 mins ago</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. Affiliate Program Pill (bg-violet-200/95, text-violet-900, border-violet-400/80, rounded-[24px]) */}
          <button
            onClick={() => {
              setAffiliateModalOpen(true);
              setLangMenuOpen(false);
              setNotifMenuOpen(false);
              setProfileMenuOpen(false);
            }}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-[24px] bg-violet-200/95 hover:bg-violet-200 text-violet-900 border border-violet-400/80 text-sm font-semibold transition-colors shadow-[0_6px_24.2px_-10px_rgba(41,52,61,0.22)] cursor-pointer"
          >
            <Star className="w-5 h-5 text-violet-900 stroke-[1.8]" />
            <span>Affiliate Program</span>
          </button>

          {/* 4. User Avatar (Far Right: 40x40 rounded-full bg-gray-100 text-gray-400) */}
          <div className="relative">
            <button
              onClick={() => {
                setProfileMenuOpen(!profileMenuOpen);
                setLangMenuOpen(false);
                setNotifMenuOpen(false);
              }}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer"
              aria-label="User Account"
            >
              <User className="w-5 h-5 text-gray-400 fill-gray-400" />
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 py-2.5 z-40 animate-in fade-in duration-150">
                {/* Active Current User Card */}
                <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-indigo-50/50 border-b border-gray-100 mx-2 rounded-xl mb-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">
                      {currentUser.role}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-600">
                      {currentUser.balance}
                    </span>
                  </div>
                  <div className="font-semibold text-sm text-gray-900 mt-1.5">{currentUser.name}</div>
                  <div className="text-xs text-gray-500 truncate">{currentUser.email}</div>
                  <div className="text-[11px] text-purple-800 font-medium mt-1 truncate">
                    🏬 {currentUser.storeName}
                  </div>
                </div>

                {/* 5 Switchable Users Section */}
                <div className="px-4 py-1.5">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                    <Users className="w-3 h-3 text-purple-600" />
                    <span>Switch Account (5 Profiles)</span>
                  </div>
                  <div className="space-y-1">
                    {USERS.map((usr) => {
                      const isCurrent = usr.id === currentUser.id;
                      return (
                        <button
                          key={usr.id}
                          onClick={() => {
                            onSelectUser(usr);
                            setProfileMenuOpen(false);
                          }}
                          className={`w-full p-2 rounded-xl text-left flex items-center justify-between transition-colors text-xs cursor-pointer ${
                            isCurrent
                              ? 'bg-purple-100/70 border border-purple-200 font-bold text-purple-900'
                              : 'hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold">{usr.label}: {usr.name}</span>
                              <span className="text-[10px] text-gray-400">({usr.market})</span>
                            </div>
                            <div className="text-[10px] text-gray-500 truncate max-w-[170px]">
                              {usr.storeName}
                            </div>
                          </div>
                          {isCurrent && <Check className="w-4 h-4 text-purple-600 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Links */}
                <div className="pt-2 border-t border-gray-100 text-xs">
                  <button
                    onClick={() => { setActivePage('settings'); setProfileMenuOpen(false); }}
                    className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-gray-500" />
                    <span>Account & Store Settings</span>
                  </button>
                  <button
                    onClick={() => { setActivePage('my-invoices'); setProfileMenuOpen(false); }}
                    className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                  >
                    <Shield className="w-4 h-4 text-gray-500" />
                    <span>Invoices & Weekly Payout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Affiliate Program Modal */}
      {affiliateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in duration-150">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#F3EFFE] flex items-center justify-center text-[#6D28D9]">
                  <Star className="w-4.5 h-4.5 fill-[#7C3AED]/20" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#2D2A5C]">Zambeel Affiliate Program</h3>
                  <p className="text-xs text-gray-500">Earn commissions for every merchant referral</p>
                </div>
              </div>
              <button
                onClick={() => setAffiliateModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#F8F7FF] border border-purple-100 rounded-xl p-4 mb-4">
              <p className="text-xs font-medium text-gray-600 mb-2">Your Referral Link</p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={referralLink}
                  className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-700 font-mono"
                />
                <button
                  onClick={handleCopyReferral}
                  className="px-3 py-2 rounded-lg bg-[#4C3BCF] hover:bg-[#3F30B5] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setAffiliateModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
