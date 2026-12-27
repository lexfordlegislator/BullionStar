import React, { useState } from 'react';
import {
  ChevronDown,
  Globe,
  Mail,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useBullion } from '../context/BullionContext';
import { SUPPORTED_LANGUAGES } from '../data/translations';
import { CurrencyCode, LanguageCode, MetalType, StockLocation } from '../types/bullion';
import { BullionStarLogo } from './BullionStarLogo';

interface HeaderProps {
  onSelectMetalChart: (metal: 'Gold' | 'Silver' | 'Platinum' | 'Palladium') => void;
}

const CURRENCIES: CurrencyCode[] = ['USD', 'SGD', 'EUR', 'AUD', 'GBP', 'CHF'];
const LOCATIONS: StockLocation[] = ['Singapore', 'New Zealand', 'United States'];

export const Header: React.FC<HeaderProps> = ({ onSelectMetalChart }) => {
  const {
    view,
    setView,
    scrollToContact,
    catalogFilter,
    setCatalogFilter,
    language,
    setLanguage,
    t,
    currency,
    setCurrency,
    stockLocation,
    setStockLocation,
    searchQuery,
    setSearchQuery,
    formatMoney,
    products,
    getProductPriceUSD,
    cart,
    setCartOpen,
    isLoggedIn,
    openAuthModal,
    logout,
    client,
    notifications,
  } = useBullion();

  const [searchFocused, setSearchFocused] = useState(false);
  const [accountDropdown, setAccountDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartUSD = cart.reduce((acc, item) => acc + getProductPriceUSD(item.product) * item.quantity, 0);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchResults = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (p.giaNumber && p.giaNumber.includes(searchQuery))
        )
        .slice(0, 6)
    : [];

  const navigateCategory = (
    filter: MetalType | 'All',
    targetView: 'catalog' | 'home' | 'charts' | 'vaults' | 'account' | 'admin'
  ) => {
    setCatalogFilter(filter);
    setView(targetView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    {
      label: 'Buy Gold & Silver',
      active: view === 'catalog' && catalogFilter !== 'Diamond',
      action: () => navigateCategory('All', 'catalog'),
    },
    {
      label: 'Vault Storage',
      active: view === 'vaults',
      action: () => navigateCategory('All', 'vaults'),
    },
    {
      label: 'GIA Diamonds',
      active: view === 'catalog' && catalogFilter === 'Diamond',
      action: () => navigateCategory('Diamond', 'catalog'),
    },
    {
      label: 'Live Spot Charts',
      active: view === 'charts',
      action: () => {
        onSelectMetalChart('Gold');
        navigateCategory('All', 'charts');
      },
    },
    {
      label: 'Audit & Insurance',
      active: false,
      action: () => {
        if (isLoggedIn) {
          navigateCategory('All', 'account');
        } else {
          navigateCategory('All', 'vaults');
        }
      },
    },
    {
      label: t('nav.contact'),
      active: false,
      action: () => {
        setMobileMenuOpen(false);
        scrollToContact();
      },
    },
  ];

  return (
    <header className="w-full bg-white sticky top-0 z-40 no-print shadow-xs">
      {/* 1. Quiet Light Utility Strip (Tablet & Desktop >= 768px) */}
      <div className="hidden md:block bg-[#F7F7F7] text-[#555555] text-xs border-b border-[#E5E7EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
            <label className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
              <Globe className="w-3.5 h-3.5 text-[#D1871B]" />
              <span className="sr-only">Language</span>
              <select
                aria-label={t('footer.languageLabel')}
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-[#1F2937] font-medium focus:outline-none cursor-pointer pr-1"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-white text-[#1F2937]">
                    {l.label}
                  </option>
                ))}
              </select>
            </label>

            <span className="text-[#D1D5DB]" aria-hidden="true">|</span>

            <label className="flex items-center gap-1 whitespace-nowrap shrink-0">
              <span className="text-[#6B7280]">{t('header.currency')}</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-transparent text-[#D1871B] font-bold focus:outline-none cursor-pointer tabular-nums"
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c} className="bg-white text-[#1F2937]">
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <span className="text-[#D1D5DB]" aria-hidden="true">|</span>

            <label className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
              <MapPin className="w-3.5 h-3.5 text-[#D1871B]" />
              <span className="text-[#6B7280]">{t('header.stockLocation')}</span>
              <select
                value={stockLocation}
                onChange={(e) => setStockLocation(e.target.value as StockLocation)}
                className="bg-transparent text-[#1F2937] font-medium focus:outline-none cursor-pointer"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} className="bg-white text-[#1F2937]">
                    {loc}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline text-[#6B7280] font-medium whitespace-nowrap shrink-0">
              {t('header.gstNotice')}
            </span>
            <span className="hidden lg:inline text-[#D1D5DB]" aria-hidden="true">|</span>
            <a
              href="mailto:info@bullionstar.in.net"
              className="inline-flex items-center gap-1.5 text-[#1F2937] hover:text-[#D1871B] transition-colors whitespace-nowrap shrink-0 font-medium"
              title="Email BullionStar Support"
            >
              <Mail className="w-3.5 h-3.5 text-[#D1871B] shrink-0" />
              <span>info@bullionstar.in.net</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main White Header Bar: Logo (Left) · Search Bar (Center) · SIGN UP / LOGIN / Cart (Right) */}
      <div className="bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          <button
            onClick={() => navigateCategory('All', 'home')}
            className="flex items-center text-left group whitespace-nowrap shrink-0 max-w-[155px] sm:max-w-[230px] focus:outline-none"
            aria-label="BullionStar Home"
          >
            <BullionStarLogo variant="light" size="md" />
          </button>

          {/* Center White Search Bar with Solid Amber-Gold Square Search Button */}
          <div className="hidden md:block flex-1 max-w-xl relative">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchFocused(false);
                setView('catalog');
              }}
              className="relative flex items-stretch"
            >
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('header.searchPlaceholder')}
                className="w-full h-10 ps-4 pe-3 text-sm bg-white border border-[#D1D5DB] border-r-0 rounded-l text-[#1F2937] placeholder:text-[#6B7280] focus:outline-none focus:border-[#D1871B]"
              />
              <button
                type="submit"
                aria-label="Search Catalog"
                className="w-11 h-10 bg-[#D1871B] hover:bg-[#B87312] text-white rounded-r transition-colors flex items-center justify-center shrink-0"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {searchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-11 bg-white border border-[#E5E7EB] rounded shadow-lg z-50 divide-y divide-[#F2F2F2]">
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    onMouseDown={() => {
                      setCatalogFilter(item.category);
                      setView('catalog');
                      setSearchFocused(false);
                    }}
                    className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#FDF6EC] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1F2937] truncate">{item.name}</p>
                      <p className="text-xs text-[#6B7280]">
                        {item.mintOrLab} · {item.weightLabel}
                        {item.giaNumber ? ` · GIA #${item.giaNumber}` : ''}
                      </p>
                    </div>
                    <span className="text-sm font-mono font-bold text-[#D1871B] tabular-nums shrink-0">
                      {formatMoney(getProductPriceUSD(item))}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Controls: Mobile Language, SIGN UP / LOGIN or Account, Cart, Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Compact Mobile Language Switcher (< 768px) */}
            <div className="relative md:hidden inline-flex items-center justify-center gap-1 h-9 px-2 bg-[#F7F7F7] border border-[#E5E7EB] rounded text-xs font-semibold text-[#1F2937]">
              <Globe className="w-3.5 h-3.5 text-[#D1871B] shrink-0" />
              <span className="uppercase">{language}</span>
              <select
                aria-label={t('footer.languageLabel')}
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            {!isLoggedIn ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => openAuthModal('signup')}
                  className="hidden md:inline-flex items-center justify-center px-4 h-10 bg-[#D1871B] hover:bg-[#B87312] text-white rounded text-xs font-bold uppercase tracking-wide transition-colors whitespace-nowrap shrink-0"
                >
                  SIGN UP
                </button>
                <button
                  onClick={() => openAuthModal('signin')}
                  className="h-9 md:h-10 px-3 md:px-4 bg-white hover:bg-[#FDF6EC] border-[1.5px] border-[#D1871B] rounded text-xs font-bold uppercase tracking-wide text-[#D1871B] transition-colors whitespace-nowrap shrink-0"
                >
                  LOGIN
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setAccountDropdown(!accountDropdown)}
                  className="h-9 md:h-10 flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 bg-[#FDF6EC] hover:bg-[#F9EBD5] border border-[#D1871B]/50 rounded text-xs sm:text-sm font-medium text-[#1F2937] transition-colors whitespace-nowrap shrink-0"
                  aria-label={t('header.yourAccountDashboard')}
                >
                  <User className="w-4 h-4 text-[#D1871B] shrink-0" />
                  <span className="sm:hidden text-xs font-semibold text-[#1F2937]">
                    {(client.full_name || 'Portal').split(' ')[0]}
                  </span>
                  <div className="text-left hidden sm:block">
                    <div className="text-xs font-bold text-[#1F2937] leading-tight">
                      {(client.full_name || 'Vault Client').split(' ')[0]}
                      {unreadCount > 0 && (
                        <span className="ml-1 text-[#D1871B] font-mono">({unreadCount})</span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-[#6B7280] leading-tight">
                      {client.vault_id || 'BS-SG'}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                </button>

                {accountDropdown && (
                  <div className="absolute right-0 top-11 sm:top-12 w-64 max-w-[calc(100vw-2rem)] bg-white border border-[#E5E7EB] rounded shadow-lg z-50 py-1.5">
                    <div className="px-4 py-2 border-b border-[#F2F2F2]">
                      <p className="text-xs font-bold text-[#1F2937] truncate">{client.full_name}</p>
                      <p className="text-[11px] text-[#6B7280] truncate">{client.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setView('account');
                        setAccountDropdown(false);
                      }}
                      className="w-full text-start px-4 py-2.5 text-sm font-medium text-[#1F2937] hover:bg-[#FDF6EC] hover:text-[#D1871B]"
                    >
                      {t('header.yourAccountDashboard')}
                    </button>
                    <button
                      onClick={() => {
                        logout();
                        setAccountDropdown(false);
                      }}
                      className="w-full text-start px-4 py-2.5 text-sm font-medium text-rose-700 hover:bg-rose-50 border-t border-[#F2F2F2] mt-1"
                    >
                      {t('header.signOut')}
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() => setCartOpen(true)}
              aria-label="Open Cart"
              className="h-9 md:h-10 flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 bg-[#F7F7F7] hover:bg-[#FDF6EC] border border-[#E5E7EB] hover:border-[#D1871B] text-[#1F2937] rounded font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingCart className="w-4 h-4 text-[#D1871B] shrink-0" />
              <span className="tabular-nums font-bold">{totalCartItems}</span>
              <span className="hidden lg:inline border-l border-[#D1D5DB] pl-2 font-mono text-xs font-semibold text-[#1F2937] tabular-nums">
                {formatMoney(totalCartUSD)}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-9 w-9 flex items-center justify-center text-[#1F2937] hover:bg-[#F7F7F7] border border-[#E5E7EB] rounded transition-colors shrink-0"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Full-Width Solid Warm Amber-Gold Category Navigation Bar (#D1871B) */}
      <nav className="bg-[#D1871B] text-white border-y border-[#B87312]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 hidden lg:flex items-center justify-between gap-4">
          <div className="flex items-center">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`px-3.5 xl:px-4 py-3 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  item.active
                    ? 'bg-[#B87312] border-white text-white'
                    : 'border-transparent text-white hover:bg-[#B87312]'
                }`}
              >
                {item.label}
              </button>
            ))}
            {isLoggedIn && (
              <button
                onClick={() => navigateCategory('All', 'account')}
                className={`px-3.5 xl:px-4 py-3 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  view === 'account'
                    ? 'bg-[#B87312] border-white text-white'
                    : 'border-transparent text-white hover:bg-[#B87312]'
                }`}
              >
                {t('nav.yourAccount')}
              </button>
            )}
          </div>

          <div className="hidden xl:inline-flex items-center px-3 py-1 bg-[#B87312] border border-white/30 rounded text-[11px] font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0">
            CRYPTO &amp; WIRE ACCEPTED
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white text-[#1F2937] px-4 py-4 space-y-3 border-t border-[#E5E7EB] shadow-lg max-h-[calc(100vh-64px)] overflow-y-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                setView('catalog');
              }}
              className="flex items-stretch"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('header.mobileSearchPlaceholder')}
                className="flex-1 min-w-0 h-11 px-3.5 text-base bg-white border border-[#D1D5DB] border-r-0 rounded-l text-[#1F2937] placeholder:text-[#6B7280] focus:outline-none focus:border-[#D1871B]"
              />
              <button
                type="submit"
                aria-label="Search Catalog"
                className="h-11 px-4 bg-[#D1871B] hover:bg-[#B87312] text-white rounded-r font-semibold flex items-center justify-center shrink-0"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {!isLoggedIn && (
              <div className="grid grid-cols-2 gap-2 pb-3 border-b border-[#E5E7EB]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal('signin');
                  }}
                  className="min-h-[44px] px-3 py-2.5 bg-white border-[1.5px] border-[#D1871B] text-[#D1871B] rounded text-sm font-bold uppercase tracking-wide"
                >
                  LOGIN
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal('signup');
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#D1871B] text-white rounded text-sm font-bold uppercase tracking-wide"
                >
                  SIGN UP
                </button>
              </div>
            )}

            <div className="space-y-1">
              {[
                { label: t('nav.homeExchange'), action: () => navigateCategory('All', 'home') },
                { label: 'Buy Gold & Silver', action: () => navigateCategory('All', 'catalog') },
                { label: t('nav.goldBullion'), action: () => navigateCategory('Gold', 'catalog') },
                { label: t('nav.silverBullion'), action: () => navigateCategory('Silver', 'catalog') },
                { label: 'GIA Diamonds', action: () => navigateCategory('Diamond', 'catalog') },
                { label: 'Vault Storage', action: () => navigateCategory('All', 'vaults') },
                { label: 'Live Spot Charts', action: () => navigateCategory('All', 'charts') },
                { label: 'Audit & Insurance', action: () => navigateCategory('All', isLoggedIn ? 'account' : 'vaults') },
                { label: t('nav.yourAccountPortal'), action: () => navigateCategory('All', 'account') },
                { label: t('nav.contactUs'), action: () => { setMobileMenuOpen(false); scrollToContact(); } },
              ].map((nav) => (
                <button
                  key={nav.label}
                  onClick={nav.action}
                  className="flex items-center w-full min-h-[44px] text-start px-3.5 py-2.5 text-sm font-semibold text-[#1F2937] hover:bg-[#FDF6EC] hover:text-[#D1871B] rounded transition-colors"
                >
                  {nav.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E5E7EB]">
              <label className="flex flex-col gap-1 text-[11px] font-medium text-[#6B7280]">
                <span>{t('header.currency')}</span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="h-10 px-2.5 bg-[#F7F7F7] border border-[#E5E7EB] rounded text-sm font-bold text-[#D1871B]"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-[11px] font-medium text-[#6B7280]">
                <span>{t('header.stockLocation')}</span>
                <select
                  value={stockLocation}
                  onChange={(e) => setStockLocation(e.target.value as StockLocation)}
                  className="h-10 px-2.5 bg-[#F7F7F7] border border-[#E5E7EB] rounded text-sm font-medium text-[#1F2937]"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <a
                href="mailto:info@bullionstar.in.net"
                className="inline-flex items-center gap-1.5 text-[#D1871B] font-semibold"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>info@bullionstar.in.net</span>
              </a>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#555555]">
                Crypto &amp; Wire Accepted
              </span>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
