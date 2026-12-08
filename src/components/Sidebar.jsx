import React, { useState } from 'react';
import {
  Menu,
  ChevronDown,
  Phone,
  MessageCircle,
  Link2,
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
    },
    {
      id: 'settings',
      label: 'Stores Integration',
      icon: Link2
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

      {/* Sidebar Container: w-72 (288px), slate-900 -> indigo-950 -> purple-900 */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          ${isCollapsed ? 'w-[76px]' : 'w-72'}
          md:sticky md:top-0 md:h-full md:flex-shrink-0
          bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-900
          text-white flex flex-col justify-between
          transition-all duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          shadow-2xl border-r border-white/10 backdrop-blur-sm
        `}
      >
        {/* Top Control: p-6, border-b border-white/10 */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <button
              onClick={onToggleCollapse}
              className="p-1 rounded-lg text-white hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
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

          {/* Two separate pill buttons: Merchant & Agency (mt-5 flex gap-2) */}
          {!isCollapsed ? (
            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setRoleMode('merchant')}
                className={`flex-1 px-3 py-2 rounded-xl text-sm font-semibold text-center transition-all cursor-pointer border ${
                  roleMode === 'merchant'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-transparent shadow-[0_10px_30px_-10px_rgba(99,102,241,0.7)]'
                    : 'bg-transparent text-white/70 border-white/15 hover:text-white hover:border-white/30'
                }`}
              >
                Merchant
              </button>

              <button
                onClick={() => setRoleMode('agency')}
                className={`flex-1 px-3 py-2 rounded-xl text-sm font-semibold text-center transition-all cursor-pointer border ${
                  roleMode === 'agency'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-transparent shadow-[0_10px_30px_-10px_rgba(99,102,241,0.7)]'
                    : 'bg-transparent text-white/70 border-white/15 hover:text-white hover:border-white/30'
                }`}
              >
                Agency
              </button>
            </div>
          ) : (
            <div className="mt-4 flex flex-col items-center gap-1.5">
              <button
                onClick={() => setRoleMode('merchant')}
                className={`w-10 h-8 rounded-xl font-semibold text-xs flex items-center justify-center transition-all cursor-pointer ${
                  roleMode === 'merchant'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                    : 'bg-transparent text-white/70 border border-white/15'
                }`}
                title="Merchant"
              >
                M
              </button>
              <button
                onClick={() => setRoleMode('agency')}
                className={`w-10 h-8 rounded-xl font-semibold text-xs flex items-center justify-center transition-all cursor-pointer ${
                  roleMode === 'agency'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                    : 'bg-transparent text-white/70 border border-white/15'
                }`}
                title="Agency"
              >
                A
              </button>
            </div>
          )}
        </div>

        {/* Middle Navigation Links: px-4 py-6 space-y-1 */}
        <nav className="flex-1 overflow-y-auto sidebar-scroll px-4 py-6 space-y-1 min-h-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <div key={item.id} className="relative">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setActivePage(item.id);
                      if (item.toggleExpand) item.toggleExpand();
                      if (window.innerWidth < 768 && !item.hasDropdown) onClose();
                    }}
                    className={`
                      relative flex-1 flex items-center ${isCollapsed ? 'justify-center px-2 py-3.5' : 'gap-3 px-4 py-3.5'} rounded-xl transition-all duration-200 group text-sm cursor-pointer text-left h-[50px]
                      ${
                        isActive
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-purple-500/30'
                          : 'hover:bg-white/10 text-white/80 font-normal hover:text-white'
                      }
                    `}
                    title={isCollapsed ? item.label : undefined}
                  >
                    {/* Left yellow indicator bar on active item */}
                    {isActive && (
                      <span className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-[#FFC727] rounded-r-full" />
                    )}

                    <Icon
                      className={`w-[18px] h-[18px] flex-shrink-0 transition-colors ${
                        isActive ? 'text-white' : 'text-white/80 group-hover:text-white'
                      }`}
                    />
                    {!isCollapsed && (
                      <span className="truncate">
                        {item.label}
                      </span>
                    )}
                  </button>

                  {!isCollapsed && item.hasDropdown && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        item.toggleExpand();
                      }}
                      className="p-2 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer flex-shrink-0"
                      aria-label={`Toggle ${item.label} submenu`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${item.expanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                  )}
                </div>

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
                        className="w-full text-left py-1.5 px-2.5 rounded-lg text-xs font-medium text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom WhatsApp Support Widget: p-4 border-t border-white/10 */}
        <div className="p-4 border-t border-white/10">
          {!isCollapsed ? (
            <div className="p-4 rounded-xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-sm flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-semibold text-white leading-tight">
                  Zambeel Whatsapp Support
                </span>
              </div>

              <a
                href="https://wa.me/971568472271"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white p-2.5 rounded-[24px] text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm active:scale-[0.98]"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Chat with Us</span>
              </a>
            </div>
          ) : (
            <a
              href="https://wa.me/971568472271"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-sm hover:scale-105 transition-transform"
              title="Zambeel WhatsApp Support"
            >
              <Phone className="w-4 h-4" />
            </a>
          )}
        </div>
      </aside>
    </>
  );
}
