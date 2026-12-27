import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react';
import { CURRENCY_SYMBOLS, generateSpotSeries, IMAGE_PATHS } from '../data/initialData';
import { useBullion } from '../context/BullionContext';
import { ResilientImage } from './ResilientImage';

interface HeroCarouselProps {
  selectedMetal: 'Gold' | 'Silver' | 'Platinum' | 'Palladium';
  onSelectMetal: (metal: 'Gold' | 'Silver' | 'Platinum' | 'Palladium') => void;
}

interface Slide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  secondaryLabel: string;
  image: string;
  onCta: () => void;
  onSecondary: () => void;
}

type Timeframe = '1D' | '1W' | '1M' | '1Y' | '5Y';
type WeightUnit = 'oz' | 'g' | 'kg';
type FeatureTabId = 'bullion' | 'diamonds' | 'vaults' | 'audits';

const UNIT_MULTIPLIER: Record<WeightUnit, number> = {
  oz: 1,
  g: 1 / 31.1034768,
  kg: 32.1507466,
};

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ selectedMetal, onSelectMetal }) => {
  const {
    setView,
    setCatalogFilter,
    openAuthModal,
    isLoggedIn,
    spotPricesUSD,
    spotChangesPct,
    currency,
    convertFromUSD,
    pushToast,
    t,
  } = useBullion();

  const [index, setIndex] = useState(0);
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const [unit, setUnit] = useState<WeightUnit>('oz');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [featureTab, setFeatureTab] = useState<FeatureTabId>('bullion');

  // Interactive Spot Price Alert Modal state
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [alertMetal, setAlertMetal] = useState<'Gold' | 'Silver' | 'Platinum' | 'Palladium'>('Gold');
  const [alertTarget, setAlertTarget] = useState('');
  const [alertEmail, setAlertEmail] = useState('');

  const slides: Slide[] = [
    {
      id: 'vault-custody',
      kicker: t('hero.slide1.kicker'),
      title: t('hero.slide1.title'),
      subtitle: t('hero.slide1.subtitle'),
      ctaLabel: isLoggedIn ? t('hero.slide1.ctaPortal') : 'Open Vault Account',
      secondaryLabel: 'Shop Now',
      image: IMAGE_PATHS.heroVault,
      onCta: () => {
        if (isLoggedIn) setView('account');
        else openAuthModal('signup');
      },
      onSecondary: () => {
        setCatalogFilter('All');
        setView('catalog');
      },
    },
    {
      id: 'gia-diamonds',
      kicker: t('hero.slide2.kicker'),
      title: t('hero.slide2.title'),
      subtitle: t('hero.slide2.subtitle'),
      ctaLabel: t('hero.slide2.cta'),
      secondaryLabel: isLoggedIn ? t('hero.slide2.secondaryAccount') : t('header.createAccount'),
      image: IMAGE_PATHS.diamond,
      onCta: () => {
        setCatalogFilter('Diamond');
        setView('catalog');
      },
      onSecondary: () => {
        if (isLoggedIn) setView('account');
        else openAuthModal('signup');
      },
    },
    {
      id: 'showroom-exchange',
      kicker: t('hero.slide3.kicker'),
      title: t('hero.slide3.title'),
      subtitle: t('hero.slide3.subtitle'),
      ctaLabel: 'View Live Spot Charts',
      secondaryLabel: 'Singapore Vault Showroom',
      image: IMAGE_PATHS.showroom,
      onCta: () => setView('charts'),
      onSecondary: () => setView('vaults'),
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[index];
  const sym = CURRENCY_SYMBOLS[currency];
  const metalSeed =
    selectedMetal === 'Gold' ? 1 : selectedMetal === 'Silver' ? 2 : selectedMetal === 'Platinum' ? 3 : 4;
  const baseSpotUSD = spotPricesUSD[selectedMetal];

  const series = useMemo(() => {
    const raw = generateSpotSeries(baseSpotUSD, timeframe, metalSeed);
    return raw.map((pt) => ({
      label: pt.label,
      value: convertFromUSD(pt.priceUSD) * UNIT_MULTIPLIER[unit],
    }));
  }, [baseSpotUSD, timeframe, metalSeed, currency, unit]);

  const values = series.map((s) => s.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const pad = (maxVal - minVal) * 0.14 || 1;
  const yMin = minVal - pad;
  const yMax = maxVal + pad;

  const w = 360;
  const h = 132;
  const padX = 6;
  const padY = 10;

  const coords = series.map((pt, i) => {
    const x = padX + (i / (series.length - 1)) * (w - padX * 2);
    const y = padY + (1 - (pt.value - yMin) / (yMax - yMin)) * (h - padY * 2);
    return { x, y, ...pt };
  });

  const linePath = coords.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${h - padY} L ${coords[0].x.toFixed(1)} ${h - padY} Z`;

  const currentVal = series[series.length - 1].value;
  const hoveredPoint = hoverIdx !== null ? coords[hoverIdx] : null;
  const activeChange = spotChangesPct[selectedMetal];
  const isUp = activeChange >= 0;

  const featureTabs: {
    id: FeatureTabId;
    label: string;
    summary: string;
    ctaText: string;
    onAction: () => void;
  }[] = [
    {
      id: 'bullion',
      label: '0% GST Investment Metals',
      summary: 'Singapore IPM tax exemption on qualifying LBMA gold, silver & platinum bars and coins.',
      ctaText: 'Shop Bullion',
      onAction: () => {
        setCatalogFilter('All');
        setView('catalog');
      },
    },
    {
      id: 'diamonds',
      label: 'GIA Certified Diamonds',
      summary: 'D–E color, Internally Flawless investment diamonds sealed with laser-inscribed GIA dossiers.',
      ctaText: 'Browse Diamonds',
      onAction: () => {
        setCatalogFilter('Diamond');
        setView('catalog');
      },
    },
    {
      id: 'vaults',
      label: 'Allocated Vault Storage',
      summary: 'Segregated bars held under direct legal title in Singapore with stamped serial numbers.',
      ctaText: 'Explore Vaults',
      onAction: () => setView('vaults'),
    },
    {
      id: 'audits',
      label: 'Independent Audits & Insurance',
      summary: 'All-risks specie underwriting up to US$500M by Lloyd’s of London & independent BDO counts.',
      ctaText: 'Client Portal',
      onAction: () => setView('account'),
    },
  ];

  const activeFeature = featureTabs.find((ft) => ft.id === featureTab) || featureTabs[0];

  const handleSaveAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = parseFloat(alertTarget);
    if (!numeric || numeric <= 0) return;
    pushToast(
      `${alertMetal} Spot Price Alert Set`,
      `We will notify ${alertEmail.trim() || 'your inbox'} when ${alertMetal} crosses ${sym}${numeric.toLocaleString('en-US', { minimumFractionDigits: 2 })}/oz.`,
      'success'
    );
    setAlertModalOpen(false);
    setAlertTarget('');
  };

  return (
    <section className="bg-white border-b border-[#E5E7EB]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 pb-0">
        {/* Hero Split Grid: Dark Bullion Studio Banner (Left) + White Spot Price Charts Widget (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: Dark Dramatic Studio Bullion Hero Carousel */}
          <div className="lg:col-span-8 relative rounded overflow-hidden border border-[#E5E7EB] bg-[#18181B] min-h-[360px] sm:min-h-[410px] flex items-center">
            <div className="absolute inset-0">
              <ResilientImage
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-black/90 via-[#18181B]/78 to-black/35" />
            </div>

            <div className="relative z-10 w-full max-w-2xl px-5 sm:px-10 lg:px-12 pt-10 pb-14 sm:py-14 text-center sm:text-left">
              <p className="text-xs sm:text-[13px] font-semibold text-[#E5A93B] tracking-wide mb-2.5">
                {current.kicker}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl xl:text-[42px] font-bold text-[#E5A93B] leading-[1.15] [text-wrap:balance] mb-3 sm:mb-4">
                {current.title}
              </h1>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed mb-6 sm:mb-7 max-w-xl mx-auto sm:mx-0">
                {current.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3">
                <button
                  onClick={current.onCta}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-2.5 min-h-[44px] bg-[#D1871B] hover:bg-[#B87312] text-white font-bold text-sm rounded transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={current.onSecondary}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-2.5 min-h-[44px] bg-white/15 hover:bg-white/25 text-white border border-white/40 font-semibold text-sm rounded transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{current.secondaryLabel}</span>
                </button>
              </div>
            </div>

            {/* Carousel Arrows */}
            <button
              onClick={() => setIndex((prev) => (prev - 1 + slides.length) % slides.length)}
              aria-label="Previous Slide"
              className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-[#D1871B] text-white items-center justify-center border border-white/20 transition-colors z-10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
              aria-label="Next Slide"
              className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-[#D1871B] text-white items-center justify-center border border-white/20 transition-colors z-10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 flex items-center gap-2 z-10">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === index ? 'w-7 bg-[#E5A93B]' : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: White "Spot Price Charts" Widget Card */}
          <div className="lg:col-span-4 bg-white border border-[#E5E7EB] rounded flex flex-col justify-between overflow-hidden">
            {/* Widget Header */}
            <div className="px-4 py-3 bg-[#F7F7F7] border-b border-[#E5E7EB] flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[#1F2937]">Spot Price Charts</h2>
              <span className="text-[11px] font-semibold text-[#D1871B] tabular-nums">
                {currency} / {t(`charts.unit.${unit}`)}
              </span>
            </div>

            {/* Live Gold, Silver & Platinum Top Strip */}
            <div className="grid grid-cols-3 divide-x divide-[#E5E7EB] border-b border-[#E5E7EB]">
              {(['Gold', 'Silver', 'Platinum'] as const).map((m) => {
                const active = selectedMetal === m;
                const chg = spotChangesPct[m];
                const up = chg >= 0;
                return (
                  <button
                    key={m}
                    onClick={() => {
                      onSelectMetal(m);
                      setHoverIdx(null);
                    }}
                    className={`px-2.5 py-2.5 text-left transition-colors min-w-0 border-b-2 ${
                      active
                        ? 'bg-[#FDF6EC] border-[#D1871B]'
                        : 'bg-white border-transparent hover:bg-[#F7F7F7]'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-[#1F2937] truncate">{m}</div>
                    <div className="text-xs font-mono font-bold text-[#D1871B] tabular-nums mt-0.5 truncate">
                      {sym}
                      {(convertFromUSD(spotPricesUSD[m]) * UNIT_MULTIPLIER[unit]).toLocaleString(
                        'en-US',
                        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                      )}
                    </div>
                    <div
                      className={`text-[10px] font-mono tabular-nums flex items-center gap-0.5 mt-0.5 ${
                        up ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {up ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                      {up ? '+' : ''}
                      {chg.toFixed(2)}%
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Controls & Line Chart */}
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              {/* Metal & Unit Dropdowns */}
              <div className="grid grid-cols-2 gap-2">
                <select
                  aria-label="Select precious metal"
                  value={selectedMetal}
                  onChange={(e) => {
                    onSelectMetal(e.target.value as 'Gold' | 'Silver' | 'Platinum' | 'Palladium');
                    setHoverIdx(null);
                  }}
                  className="h-9 px-2.5 text-xs font-semibold bg-white border border-[#D1D5DB] rounded text-[#1F2937] focus:outline-none focus:border-[#D1871B]"
                >
                  <option value="Gold">Gold (XAU)</option>
                  <option value="Silver">Silver (XAG)</option>
                  <option value="Platinum">Platinum (XPT)</option>
                  <option value="Palladium">Palladium (XPD)</option>
                </select>
                <select
                  aria-label="Select weight unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as WeightUnit)}
                  className="h-9 px-2.5 text-xs font-semibold bg-white border border-[#D1D5DB] rounded text-[#1F2937] focus:outline-none focus:border-[#D1871B]"
                >
                  <option value="oz">Troy Oz</option>
                  <option value="g">Gram</option>
                  <option value="kg">Kilogram</option>
                </select>
              </div>

              {/* Active Spot Readout */}
              <div className="flex items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xl font-mono font-bold text-[#1F2937] tabular-nums">
                    {sym}
                    {(hoveredPoint ? hoveredPoint.value : currentVal).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                  <span className="block text-[10px] text-[#6B7280] truncate">
                    {hoveredPoint ? hoveredPoint.label : `${selectedMetal} Spot (${timeframe})`}
                  </span>
                </div>
                <span
                  className={`text-xs font-mono font-bold tabular-nums shrink-0 ${
                    isUp ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {isUp ? '+' : ''}
                  {activeChange.toFixed(2)}%
                </span>
              </div>

              {/* Timeframe Pills */}
              <div className="flex items-center justify-between gap-1">
                {(['1D', '1W', '1M', '1Y', '5Y'] as Timeframe[]).map((tf) => {
                  const active = timeframe === tf;
                  return (
                    <button
                      key={tf}
                      onClick={() => setTimeframe(tf)}
                      className={`flex-1 py-1 text-[11px] font-bold rounded transition-colors ${
                        active
                          ? 'bg-[#D1871B] text-white'
                          : 'bg-[#F3F4F6] text-[#555555] hover:bg-[#E5E7EB] hover:text-[#1F2937]'
                      }`}
                    >
                      {tf}
                    </button>
                  );
                })}
              </div>

              {/* Amber-Gold Mini SVG Chart */}
              <div className="w-full h-[126px] bg-white border border-[#E5E7EB] rounded p-1.5">
                <svg
                  viewBox={`0 0 ${w} ${h}`}
                  preserveAspectRatio="none"
                  className="w-full h-full overflow-visible"
                  onMouseLeave={() => setHoverIdx(null)}
                >
                  <defs>
                    <linearGradient id="heroMiniSpotGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D1871B" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#D1871B" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  {[0.25, 0.5, 0.75].map((ratio) => {
                    const y = padY + ratio * (h - padY * 2);
                    return (
                      <line
                        key={ratio}
                        x1={padX}
                        y1={y}
                        x2={w - padX}
                        y2={y}
                        stroke="#E5E7EB"
                        strokeDasharray="3 3"
                      />
                    );
                  })}
                  <path d={areaPath} fill="url(#heroMiniSpotGrad)" />
                  <path d={linePath} fill="none" stroke="#D1871B" strokeWidth="2.2" strokeLinejoin="round" />
                  {hoveredPoint && (
                    <>
                      <line
                        x1={hoveredPoint.x}
                        y1={padY}
                        x2={hoveredPoint.x}
                        y2={h - padY}
                        stroke="#C67D15"
                        strokeWidth="1"
                        strokeDasharray="3 2"
                      />
                      <circle cx={hoveredPoint.x} cy={hoveredPoint.y} r="3.5" fill="#D1871B" stroke="#FFFFFF" strokeWidth="1.5" />
                    </>
                  )}
                  {coords.map((pt, i) => {
                    const colWidth = (w - padX * 2) / coords.length;
                    return (
                      <rect
                        key={pt.label}
                        x={pt.x - colWidth / 2}
                        y={0}
                        width={colWidth}
                        height={h}
                        fill="transparent"
                        className="cursor-crosshair"
                        onMouseEnter={() => setHoverIdx(i)}
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Outlined Amber-Gold Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <button
                  onClick={() => setView('charts')}
                  className="py-2 px-2 bg-white hover:bg-[#FDF6EC] border border-[#D1871B] text-[#D1871B] text-xs font-bold rounded transition-colors whitespace-nowrap"
                >
                  More Charts
                </button>
                <button
                  onClick={() => {
                    setAlertMetal(selectedMetal);
                    setAlertTarget((convertFromUSD(spotPricesUSD[selectedMetal]) * 1.02).toFixed(2));
                    setAlertModalOpen(true);
                  }}
                  className="py-2 px-2 bg-white hover:bg-[#FDF6EC] border border-[#D1871B] text-[#D1871B] text-xs font-bold rounded transition-colors whitespace-nowrap"
                >
                  Set Spot Price Alerts
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Feature Bar Below Hero (Active 3px solid #D1871B bottom border) */}
        <div className="mt-5 border-t border-[#E5E7EB]">
          <div className="flex items-center overflow-x-auto no-scrollbar border-b border-[#E5E7EB]">
            {featureTabs.map((tab) => {
              const active = featureTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFeatureTab(tab.id)}
                  className={`px-4 sm:px-6 py-3.5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border-b-[3px] transition-colors ${
                    active
                      ? 'border-[#D1871B] text-[#1F2937] bg-white'
                      : 'border-transparent text-[#6B7280] bg-[#F7F7F7] hover:text-[#1F2937]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="py-3.5 px-1 sm:px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-[#555555]">
              <ShieldCheck className="w-4 h-4 text-[#D1871B] shrink-0 mt-0.5 sm:mt-0" />
              <span>{activeFeature.summary}</span>
            </div>
            <button
              onClick={activeFeature.onAction}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#D1871B] hover:text-[#B87312] whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{activeFeature.ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Spot Price Alert Modal */}
      {alertModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-3 sm:p-4 no-print">
          <div className="bg-white border border-[#E5E7EB] rounded-md w-[94vw] max-w-md shadow-xl overflow-hidden">
            <div className="px-5 py-4 bg-[#F7F7F7] border-b border-[#E5E7EB] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#D1871B]" />
                <h3 className="text-base font-bold text-[#1F2937]">Set Spot Price Alert</h3>
              </div>
              <button
                onClick={() => setAlertModalOpen(false)}
                aria-label="Close alert modal"
                className="p-1 text-[#6B7280] hover:text-[#1F2937] rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveAlert} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">Metal</label>
                <select
                  value={alertMetal}
                  onChange={(e) => setAlertMetal(e.target.value as 'Gold' | 'Silver' | 'Platinum' | 'Palladium')}
                  className="w-full px-3 py-2.5 text-base sm:text-sm border border-[#D1D5DB] rounded bg-white text-[#1F2937] focus:outline-none focus:border-[#D1871B]"
                >
                  <option value="Gold">Gold (XAU)</option>
                  <option value="Silver">Silver (XAG)</option>
                  <option value="Platinum">Platinum (XPT)</option>
                  <option value="Palladium">Palladium (XPD)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Target Spot Price ({currency} / Troy Oz)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={alertTarget}
                  onChange={(e) => setAlertTarget(e.target.value)}
                  className="w-full px-3 py-2.5 text-base sm:text-sm font-mono border border-[#D1D5DB] rounded text-[#1F2937] focus:outline-none focus:border-[#D1871B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Notification Email
                </label>
                <input
                  type="email"
                  required
                  value={alertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3 py-2.5 text-base sm:text-sm border border-[#D1D5DB] rounded text-[#1F2937] focus:outline-none focus:border-[#D1871B]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 min-h-[44px] bg-[#D1871B] hover:bg-[#B87312] text-white font-bold text-sm rounded transition-colors"
              >
                Create Price Alert
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
