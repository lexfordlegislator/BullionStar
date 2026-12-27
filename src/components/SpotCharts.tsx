import React, { useMemo, useState } from 'react';
import { RefreshCw, TrendingDown, TrendingUp } from 'lucide-react';
import { useBullion } from '../context/BullionContext';
import { CURRENCY_SYMBOLS, generateSpotSeries } from '../data/initialData';

interface SpotChartsProps {
  selectedMetal: 'Gold' | 'Silver' | 'Platinum' | 'Palladium';
  onSelectMetal: (metal: 'Gold' | 'Silver' | 'Platinum' | 'Palladium') => void;
}

type Timeframe = '1D' | '1W' | '1M' | '1Y' | '5Y';
type WeightUnit = 'oz' | 'g' | 'kg';

const UNIT_MULTIPLIER: Record<WeightUnit, number> = {
  oz: 1,
  g: 1 / 31.1034768,
  kg: 32.1507466,
};

export const SpotCharts: React.FC<SpotChartsProps> = ({ selectedMetal, onSelectMetal }) => {
  const {
    spotPricesUSD,
    spotChangesPct,
    currency,
    convertFromUSD,
    liveTickerActive,
    setLiveTickerActive,
    t,
  } = useBullion();

  const unitLabel = (u: WeightUnit) => t(`charts.unit.${u}`);

  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const [unit, setUnit] = useState<WeightUnit>('oz');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const metalSeed = selectedMetal === 'Gold' ? 1 : selectedMetal === 'Silver' ? 2 : selectedMetal === 'Platinum' ? 3 : 4;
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
  const pad = (maxVal - minVal) * 0.12 || 1;
  const yMin = minVal - pad;
  const yMax = maxVal + pad;

  const width = 820;
  const height = 260;
  const padX = 16;
  const padY = 18;

  const coords = series.map((pt, i) => {
    const x = padX + (i / (series.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (pt.value - yMin) / (yMax - yMin)) * (height - padY * 2);
    return { x, y, ...pt };
  });

  const linePath = coords.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height - padY} L ${coords[0].x.toFixed(1)} ${height - padY} Z`;

  const currentVal = series[series.length - 1].value;
  const hoveredPoint = hoverIdx !== null ? coords[hoverIdx] : null;
  const sym = CURRENCY_SYMBOLS[currency];
  const changePct = spotChangesPct[selectedMetal];
  const isUp = changePct >= 0;

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
      <div className="bg-white border border-[#E5E7EB] rounded overflow-hidden">
        {/* Top Bar */}
        <div className="px-4 sm:px-5 py-4 bg-[#F7F7F7] border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#1F2937]">{t('charts.title')}</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              {t('charts.subtitle', { currency, unit: unitLabel(unit) })}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLiveTickerActive(!liveTickerActive)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                liveTickerActive
                  ? 'bg-[#FDF6EC] border-[#D1871B] text-[#D1871B]'
                  : 'bg-white border-[#D1D5DB] text-[#6B7280]'
              }`}
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${liveTickerActive ? 'animate-spin' : ''}`}
                style={{ animationDuration: '5s' }}
              />
              <span>{liveTickerActive ? t('charts.liveActive') : t('charts.feedPaused')}</span>
            </button>
          </div>
        </div>

        {/* Metal Selector + KPI Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#E5E7EB]">
          <div className="lg:col-span-5 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-px bg-[#E5E7EB] border-b lg:border-b-0 lg:border-r border-[#E5E7EB]">
            {(['Gold', 'Silver', 'Platinum', 'Palladium'] as const).map((m) => {
              const active = selectedMetal === m;
              const chg = spotChangesPct[m];
              return (
                <button
                  key={m}
                  onClick={() => {
                    onSelectMetal(m);
                    setHoverIdx(null);
                  }}
                  className={`px-3.5 py-3 text-start transition-colors min-w-0 border-b-2 ${
                    active ? 'bg-[#FDF6EC] border-[#D1871B]' : 'bg-white border-transparent hover:bg-[#F7F7F7]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#1F2937] truncate">{t(`metal.${m}`)}</div>
                  <div className="text-xs font-mono font-bold text-[#D1871B] tabular-nums mt-0.5 truncate">
                    {sym}
                    {(convertFromUSD(spotPricesUSD[m]) * UNIT_MULTIPLIER[unit]).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </div>
                  <div
                    className={`text-[11px] font-mono tabular-nums ${
                      chg >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {chg >= 0 ? '+' : ''}
                    {chg.toFixed(2)}%
                  </div>
                </button>
              );
            })}
          </div>

          {/* Controls: Timeframe & Unit */}
          <div className="lg:col-span-7 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 bg-[#F7F7F7]">
            <div className="flex flex-wrap items-center gap-1 bg-white p-1 border border-[#E5E7EB] rounded">
              {(['1D', '1W', '1M', '1Y', '5Y'] as Timeframe[]).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-2.5 py-1.5 sm:py-1 text-xs font-bold rounded-sm transition-colors ${
                    timeframe === tf ? 'bg-[#D1871B] text-white' : 'bg-[#F3F4F6] text-[#555555] hover:text-[#1F2937]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1 bg-white p-1 border border-[#E5E7EB] rounded">
              {(['oz', 'g', 'kg'] as WeightUnit[]).map((u) => (
                <button
                  key={u}
                  onClick={() => setUnit(u)}
                  className={`px-2.5 py-1.5 sm:py-1 text-xs font-bold rounded-sm transition-colors ${
                    unit === u ? 'bg-[#1F2937] text-white' : 'text-[#555555] hover:bg-[#F2F2F2]'
                  }`}
                >
                  {unitLabel(u)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Metal Readout + Interactive Chart */}
        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3 sm:gap-4 mb-4">
            <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
              <span className="text-2xl sm:text-3xl font-mono font-bold text-[#1F2937] tabular-nums">
                {sym}
                {(hoveredPoint ? hoveredPoint.value : currentVal).toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <span className="text-xs font-medium text-[#6B7280]">
                {hoveredPoint
                  ? hoveredPoint.label
                  : t('charts.currentSpot', { metal: t(`metal.${selectedMetal}`), unit: unitLabel(unit) })}
              </span>
              <span
                className={`inline-flex items-center gap-1 text-xs font-mono font-semibold tabular-nums ${
                  isUp ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                {isUp ? '+' : ''}
                {changePct.toFixed(2)}% ({timeframe})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono tabular-nums text-[#555555]">
              <div>
                <span className="text-[#6B7280] me-1.5">{t('charts.periodHigh')}</span>
                <strong className="text-[#1F2937]">
                  {sym}
                  {maxVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </strong>
              </div>
              <div>
                <span className="text-[#6B7280] me-1.5">{t('charts.periodLow')}</span>
                <strong className="text-[#1F2937]">
                  {sym}
                  {minVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </strong>
              </div>
              <div className="hidden sm:block">
                <span className="text-[#6B7280] me-1.5">{t('charts.bidAsk')}</span>
                <strong className="text-[#1F2937]">
                  {sym}
                  {(currentVal * 0.9985).toFixed(2)} / {sym}
                  {(currentVal * 1.0015).toFixed(2)}
                </strong>
              </div>
            </div>
          </div>

          {/* Responsive SVG Chart */}
          <div className="relative w-full h-[210px] sm:h-[250px] bg-white border border-[#E5E7EB] rounded p-2">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              onMouseLeave={() => setHoverIdx(null)}
            >
              <defs>
                <linearGradient id="spotGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D1871B" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#D1871B" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {[0.2, 0.4, 0.6, 0.8].map((ratio) => {
                const y = padY + ratio * (height - padY * 2);
                return (
                  <line
                    key={ratio}
                    x1={padX}
                    y1={y}
                    x2={width - padX}
                    y2={y}
                    stroke="#E5E7EB"
                    strokeDasharray="3 3"
                  />
                );
              })}

              <path d={areaPath} fill="url(#spotGrad)" />
              <path d={linePath} fill="none" stroke="#D1871B" strokeWidth="2.5" strokeLinejoin="round" />

              {hoveredPoint && (
                <>
                  <line
                    x1={hoveredPoint.x}
                    y1={padY}
                    x2={hoveredPoint.x}
                    y2={height - padY}
                    stroke="#C67D15"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />
                  <circle cx={hoveredPoint.x} cy={hoveredPoint.y} r="5" fill="#D1871B" stroke="#FFFFFF" strokeWidth="2" />
                </>
              )}

              {coords.map((pt, i) => {
                const colWidth = (width - padX * 2) / coords.length;
                return (
                  <rect
                    key={pt.label}
                    x={pt.x - colWidth / 2}
                    y={0}
                    width={colWidth}
                    height={height}
                    fill="transparent"
                    className="cursor-crosshair"
                    onMouseEnter={() => setHoverIdx(i)}
                  />
                );
              })}
            </svg>
          </div>

          <div className="flex items-center justify-between gap-2 mt-2 px-1 text-[10px] sm:text-[11px] font-mono text-[#6B7280] overflow-hidden">
            {series
              .filter((_, idx) => idx % 2 === 0 || idx === series.length - 1)
              .map((pt, filteredIdx, arr) => {
                const showOnMobile = filteredIdx === 0 || filteredIdx === arr.length - 1 || filteredIdx % 2 === 0;
                return (
                  <span key={pt.label} className={showOnMobile ? 'inline truncate' : 'hidden sm:inline truncate'}>
                    {pt.label}
                  </span>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
};
