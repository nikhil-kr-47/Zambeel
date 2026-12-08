import React, { useState } from 'react';
import {
  Menu,
  ChevronDown,
  Phone,
  MessageCircle,
  X
} from 'lucide-react';
import {
  RocketIcon,
  HomeIcon,
  OrdersBoxIcon,
  AnalyticsBarsIcon,
  CrownIcon,
  InvoiceTicketIcon,
  BankBuildingIcon
} from './ZambeelIcons';

export default function Sidebar({ isOpen, onClose, activePage, setActivePage, isCollapsed, onToggleCollapse }) {
  const [roleMode, setRoleMode] = useState('merchant');
  const [getStartedExpanded, setGetStartedExpanded] = useState(false);
  const [goldSubExpanded, setGoldSubExpanded] = useState(false);
  const [ledgerExpanded, setLedgerExpanded] = useState(false);

  const navItems = [
    {
      id: 'get-started',
      label: 'Get Started',
      icon: RocketIcon,
      hasDropdown: true,
      expanded: getStartedExpanded,
      toggleExpand: () => setGetStartedExpanded(!getStartedExpanded),
      children: [
        { id: 'gs-countries', label: 'Country Hubs', target: 'get-started' },
        { id: 'gs-services', label: 'Core Services', target: 'get-started' },
        { id: 'gs-onboarding', label: 'Quick Onboarding', target: 'get-started' }
      ]
    },
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: HomeIcon
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: OrdersBoxIcon
    },
    {
      id: 'orders-analytics',
      label: 'Orders Analytics',
      icon: AnalyticsBarsIcon
    },
    {
      id: 'gold-subscription',
      label: 'Gold Subscription',
      icon: CrownIcon,
      hasDropdown: true,
      expanded: goldSubExpanded,
      toggleExpand: () => setGoldSubExpanded(!goldSubExpanded),
      children: [
        { id: 'gold-tier', label: 'VIP Pricing Tier', target: 'gold-subscription' },
        { id: 'gold-perks', label: 'Exclusive Sourcing Perks', target: 'gold-subscription' },
        { id: 'gold-manager', label: 'Dedicated Account Lead', target: 'gold-subscription' }
      ]
    },
    {
      id: 'my-invoices',
      label: 'Ledger and Invoices',
      icon: InvoiceTicketIcon,
      hasDropdown: true,
      expanded: ledgerExpanded,
      toggleExpand: () => setLedgerExpanded(!ledgerExpanded),
      children: [
        { id: 'inv-list', label: 'My Invoices', target: 'my-invoices' },
        { id: 'inv-ledger', label: 'Account Ledger', target: 'my-invoices' },
        { id: 'inv-payouts', label: 'Weekly Payouts', target: 'my-invoices' }
      ]
    },
    {
      id: 'bank-accounts',
      label: 'Bank Accounts',
      icon: BankBuildingIcon
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Sidebar Container: #1E1B3A dark navy/indigo, ~264px width */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          ${isCollapsed ? 'w-[76px]' : 'w-[264px]'}
          md:sticky md:top-0 md:h-full md:flex-shrink-0
          bg-[#1E1B3A]
          text-white flex flex-col justify-between
          transition-all duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          shadow-xl md:shadow-none border-r border-white/5
        `}
      >
        {/* Top Control: Hamburger + Segmented Mode Switch Pill */}
        <div className="px-4 pt-4 pb-3.5 border-b border-white/10">
          <div className="flex items-center justify-between mb-3.5 px-0.5">
            <button
              onClick={onToggleCollapse}
              className="p-1.5 rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Menu className="w-5 h-5 stroke-[2]" />
            </button>

            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-white/10 text-gray-400 md:hidden cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Segmented Pill: Merchant (active violet gradient) / Agency (inactive dark fill) */}
          {!isCollapsed ? (
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#141129] border border-white/10">
              <button
                onClick={() => setRoleMode('merchant')}
                className={`transition-all duration-200 py-2 px-3 rounded-lg text-xs sm:text-[13px] font-semibold text-center cursor-pointer ${
                  roleMode === 'merchant'
                    ? 'bg-gradient-to-r from-[#4C3BCF] to-[#7B5FE0] text-white shadow-sm'
                    : 'bg-transparent text-gray-400 hover:text-white'
                }`}
              >
                Merchant
              </button>

              <button
                onClick={() => setRoleMode('agency')}
                className={`transition-all duration-200 py-2 px-3 rounded-lg text-xs sm:text-[13px] font-semibold text-center cursor-pointer ${
                  roleMode === 'agency'
                    ? 'bg-gradient-to-r from-[#4C3BCF] to-[#7B5FE0] text-white shadow-sm'
                    : 'bg-transparent text-gray-400 hover:text-white'
                }`}
              >
                Agency
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5">
              <button
                onClick={() => setRoleMode('merchant')}
                className={`w-10 h-8 rounded-lg font-semibold text-xs flex items-center justify-center transition-all cursor-pointer ${
                  roleMode === 'merchant'
                    ? 'bg-gradient-to-r from-[#4C3BCF] to-[#7B5FE0] text-white'
                    : 'bg-[#141129] text-gray-400 hover:text-white'
                }`}
                title="Merchant"
              >
                M
              </button>
              <button
                onClick={() => setRoleMode('agency')}
                className={`w-10 h-8 rounded-lg font-semibold text-xs flex items-center justify-center transition-all cursor-pointer ${
                  roleMode === 'agency'
                    ? 'bg-gradient-to-r from-[#4C3BCF] to-[#7B5FE0] text-white'
                    : 'bg-[#141129] text-gray-400 hover:text-white'
                }`}
                title="Agency"
              >
                A
              </button>
            </div>
          )}
        </div>

        {/* Middle Navigation Links */}
        <div className="flex-1 overflow-y-auto sidebar-scroll px-3.5 space-y-1.5 pt-3.5 pb-4 min-h-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <div key={item.id} className="relative">
                <button
                  onClick={() => {
                    setActivePage(item.id);
                    if (item.toggleExpand) item.toggleExpand();
                    if (window.innerWidth < 768 && !item.hasDropdown) onClose();
                  }}
                  className={`
                    relative flex items-center ${isCollapsed ? 'justify-center px-2 py-3' : 'justify-between px-3.5 py-2.5'} w-full rounded-xl transition-all duration-200 group text-[14px] font-medium cursor-pointer text-left
                    ${
                      isActive
                        ? 'bg-gradient-to-r from-[#4C3BCF] to-[#7B5FE0] text-white font-semibold shadow-sm'
                        : 'hover:bg-white/5 text-gray-400 hover:text-white'
                    }
                  `}
                  title={isCollapsed ? item.label : undefined}
                >
                  <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
                    <Icon
                      className={`w-[18px] h-[18px] flex-shrink-0 transition-colors ${
                        isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                      }`}
                    />
                    {!isCollapsed && (
                      <span className="leading-snug truncate">
                        {item.label}
                      </span>
                    )}
                  </div>

                  {!isCollapsed && item.hasDropdown && (
                    <ChevronDown
                      className={`w-4 h-4 flex-shrink-0 transition-transform ml-1 ${
                        isActive ? 'text-white/90' : 'text-gray-400'
                      } ${item.expanded ? 'rotate-180' : ''}`}
                    />
                  )}
                </button>

                {/* Sub-items when expanded */}
                {!isCollapsed && item.hasDropdown && item.expanded && item.children && (
                  <div className="mt-1 ml-6 pl-3 border-l border-white/15 space-y-1 py-1">
                    {item.children.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => {
                          setActivePage(child.target || item.id);
                          if (window.innerWidth < 768) onClose();
                        }}
                        className="w-full text-left py-1.5 px-2.5 rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sticky Bottom WhatsApp Support Widget */}
        <div className="p-3.5 pt-2.5 border-t border-white/10 bg-[#1E1B3A]">
          {!isCollapsed ? (
            <div className="bg-[#27234B] border border-white/10 rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-sm flex-shrink-0">
                  <MessageCircle className="w-4 h-4 fill-white text-white" />
                </div>
                <span className="text-xs font-semibold text-white leading-tight">
                  Zambeel WhatsApp Support
                </span>
              </div>

              <a
                href="https://wa.me/971568472271"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white py-2 px-3 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-[0.98]"
              >
                <Phone className="w-3.5 h-3.5 fill-white" />
                <span>Chat with Us</span>
              </a>
            </div>
          ) : (
            <a
              href="https://wa.me/971568472271"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 mx-auto rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-sm hover:scale-105 transition-transform"
              title="Zambeel WhatsApp Support"
            >
              <Phone className="w-4 h-4 fill-white" />
            </a>
          )}
        </div>
      </aside>
    </>
  );
}
