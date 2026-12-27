import React, { useState } from 'react';
import { Check, Eye, Plus, ShieldCheck, X } from 'lucide-react';
import { useBullion } from '../context/BullionContext';
import { MetalType, Product } from '../types/bullion';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogProps {
  mode: 'homepage' | 'full';
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ mode }) => {
  const {
    products,
    catalogFilter,
    setCatalogFilter,
    stockLocation,
    searchQuery,
    setSearchQuery,
    formatMoney,
    getProductPriceUSD,
    addToCart,
    setView,
    t,
  } = useBullion();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [fulfillmentChoice, setFulfillmentChoice] = useState<
    'Vault Storage (Singapore)' | 'Showroom Pickup (45 New Bridge Rd)' | 'Insured Delivery'
  >('Vault Storage (Singapore)');

  const trendingMetals = products.filter((p) => p.category !== 'Diamond' && p.trending).slice(0, 4);
  const certifiedDiamonds = products.filter((p) => p.category === 'Diamond');

  const filteredProducts = products.filter((p) => {
    const matchesCategory = catalogFilter === 'All' || p.category === catalogFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.mintOrLab.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.giaNumber && p.giaNumber.includes(searchQuery));
    return matchesCategory && matchesSearch;
  });

  const renderCard = (product: Product) => {
    const priceUSD = getProductPriceUSD(product);
    const availableAtSelectedLocation = product.locations.includes(stockLocation);

    return (
      <div
        key={product.id}
        className="bg-white border border-[#E5E7EB] rounded hover:border-[#D1871B] hover:shadow-md transition-all flex flex-col overflow-hidden"
      >
        <div
          onClick={() => setSelectedProduct(product)}
          className="aspect-[4/3] bg-[#F7F7F7] border-b border-[#E5E7EB] overflow-hidden cursor-pointer relative group"
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
          />
        </div>

        <div className="p-4 flex-1 flex flex-col">
          {/* Unboxed Metadata */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] mb-1.5">
            <span className="truncate">
              {product.mintOrLab} · {product.weightLabel}
            </span>
            {product.gstExempt && (
              <span className="text-emerald-700 font-semibold shrink-0">{t('catalog.gstExempt')}</span>
            )}
          </div>

          <h3
            onClick={() => setSelectedProduct(product)}
            className="text-sm font-bold text-[#1F2937] leading-snug mb-2 cursor-pointer hover:text-[#D1871B] transition-colors line-clamp-2"
          >
            {product.name}
          </h3>

          <div className="text-xs text-[#555555] space-y-0.5 mb-3">
            <div>{product.purityOrGrade}</div>
            {product.giaNumber && (
              <div className="font-mono text-[11px] font-semibold text-[#1F2937]">
                GIA Report #{product.giaNumber} · {product.cutGrade}
              </div>
            )}
            <div className="text-[11px] text-[#6B7280]">
              {availableAtSelectedLocation
                ? t('catalog.inStock', { location: stockLocation })
                : t('catalog.availableIn', { location: product.locations[0] })}
            </div>
          </div>

          <div className="mt-auto pt-3 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] text-[#6B7280]">
                {product.category === 'Diamond'
                  ? t('catalog.fixedPrice')
                  : t('catalog.spotPlus', { pct: product.premiumPct.toFixed(2) })}
              </div>
              <div className="text-base font-mono font-bold text-[#D1871B] tabular-nums">
                {formatMoney(priceUSD)}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setSelectedProduct(product)}
                aria-label={`Inspect ${product.name}`}
                className="p-2 border border-[#E5E7EB] rounded text-[#555555] hover:text-[#1F2937] hover:bg-[#F7F7F7] transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                onClick={() => addToCart(product, 1, 'Vault Storage (Singapore)')}
                className="inline-flex items-center gap-1 px-3 py-2 bg-[#D1871B] hover:bg-[#B87312] text-white font-bold text-xs rounded transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t('catalog.add')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {mode === 'homepage' ? (
        <div className="space-y-10 bg-white">
          {/* Trending Bullion Products */}
          <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-9">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-5 pb-3 border-b border-[#E5E7EB]">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937]">
                  {t('catalog.trendingTitle')}
                </h2>
                <p className="text-sm text-[#6B7280] mt-0.5">
                  {t('catalog.trendingSub', { location: stockLocation })}
                </p>
              </div>
              <button
                onClick={() => {
                  setCatalogFilter('All');
                  setView('catalog');
                }}
                className="text-sm font-bold text-[#D1871B] hover:text-[#B87312] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                {t('catalog.viewFull')}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {trendingMetals.map(renderCard)}
            </div>
          </section>

          {/* Certified GIA Diamonds Showcase */}
          <section className="bg-[#F7F7F7] border-y border-[#E5E7EB] py-10">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-5 pb-3 border-b border-[#E5E7EB]">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937]">
                    {t('catalog.diamondsTitle')}
                  </h2>
                  <p className="text-sm text-[#6B7280] mt-0.5">{t('catalog.diamondsSub')}</p>
                </div>
                <button
                  onClick={() => {
                    setCatalogFilter('Diamond');
                    setView('catalog');
                  }}
                  className="text-sm font-bold text-[#D1871B] hover:text-[#B87312] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  {t('catalog.viewDiamonds')}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {certifiedDiamonds.map(renderCard)}
              </div>
            </div>
          </section>
        </div>
      ) : (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E5E7EB] mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#1F2937]">{t('catalog.exchangeTitle')}</h1>
              <p className="text-sm text-[#6B7280] mt-1">
                {t('catalog.showingProducts', { count: filteredProducts.length })}
              </p>
            </div>

            <div className="flex items-center gap-1.5 bg-[#F7F7F7] p-1 border border-[#E5E7EB] rounded overflow-x-auto no-scrollbar max-w-full">
              {(['All', 'Gold', 'Silver', 'Platinum', 'Palladium', 'Diamond'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCatalogFilter(cat as MetalType | 'All')}
                  className={`px-3 py-2 sm:py-1.5 text-xs font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    catalogFilter === cat
                      ? 'bg-[#D1871B] text-white'
                      : 'text-[#555555] hover:bg-white hover:text-[#1F2937]'
                  }`}
                >
                  {t(`metal.${cat}`)}
                </button>
              ))}
            </div>
          </div>

          {searchQuery && (
            <div className="mb-5 flex items-center justify-between gap-3 bg-[#FDF6EC] px-4 py-2.5 border border-[#E5A93B]/50 rounded text-sm">
              <span className="min-w-0 truncate text-[#1F2937]">
                {t('catalog.filteredBySearch')}{' '}
                <strong className="text-[#1F2937]">{searchQuery}</strong>
              </span>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[#D1871B] hover:underline shrink-0"
              >
                {t('catalog.clearFilter')}
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="bg-[#F7F7F7] border border-[#E5E7EB] rounded p-8 sm:p-12 text-center">
              <p className="text-base font-bold text-[#1F2937]">{t('catalog.noMatchesTitle')}</p>
              <p className="text-sm text-[#6B7280] mt-1">{t('catalog.noMatchesSub')}</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setCatalogFilter('All');
                }}
                className="mt-4 px-5 py-2.5 bg-[#D1871B] hover:bg-[#B87312] text-white text-sm font-bold rounded transition-colors"
              >
                {t('catalog.resetFilters')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map(renderCard)}
            </div>
          )}
        </section>
      )}

      {/* Product Assay & Dossier Inspection Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white border border-[#E5E7EB] rounded-md w-[94vw] max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-[#F7F7F7] border-b border-[#E5E7EB] sticky top-0 z-10">
              <div className="min-w-0">
                <p className="text-xs text-[#D1871B] font-mono font-bold truncate">{selectedProduct.sku}</p>
                <h3 className="text-base sm:text-lg font-bold text-[#1F2937] leading-snug">
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product modal"
                className="p-1.5 text-[#6B7280] hover:text-[#1F2937] hover:bg-[#E5E7EB] rounded shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-[#F7F7F7] p-4 sm:p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E5E7EB]">
                <div className="aspect-[4/3] w-full rounded overflow-hidden border border-[#E5E7EB] bg-white">
                  <ResilientImage src={selectedProduct.image} alt={selectedProduct.name} />
                </div>
              </div>

              <div className="p-4 sm:p-6 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-sm text-[#555555] leading-relaxed mb-4">
                    {selectedProduct.description}
                  </p>

                  <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs border-t border-b border-[#E5E7EB] py-3">
                    <div>
                      <dt className="text-[#6B7280]">{t('catalog.mintOrLab')}</dt>
                      <dd className="font-bold text-[#1F2937]">{selectedProduct.mintOrLab}</dd>
                    </div>
                    <div>
                      <dt className="text-[#6B7280]">{t('catalog.weightCarat')}</dt>
                      <dd className="font-bold text-[#1F2937]">{selectedProduct.weightLabel}</dd>
                    </div>
                    <div>
                      <dt className="text-[#6B7280]">{t('catalog.purityGrade')}</dt>
                      <dd className="font-bold text-[#1F2937]">{selectedProduct.purityOrGrade}</dd>
                    </div>
                    <div>
                      <dt className="text-[#6B7280]">{t('catalog.singaporeGst')}</dt>
                      <dd className="font-bold text-emerald-700">
                        {selectedProduct.gstExempt
                          ? t('catalog.gstExemptFull')
                          : t('catalog.gstStandard')}
                      </dd>
                    </div>
                    {selectedProduct.giaNumber && (
                      <div className="col-span-2">
                        <dt className="text-[#6B7280]">{t('catalog.giaCut')}</dt>
                        <dd className="font-mono font-bold text-[#D1871B]">
                          #{selectedProduct.giaNumber} · {selectedProduct.cutGrade}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-4">
                    <label className="block text-xs font-bold text-[#1F2937] mb-1.5">
                      {t('catalog.selectDelivery')}
                    </label>
                    <select
                      value={fulfillmentChoice}
                      onChange={(e) =>
                        setFulfillmentChoice(
                          e.target.value as
                            | 'Vault Storage (Singapore)'
                            | 'Showroom Pickup (45 New Bridge Rd)'
                            | 'Insured Delivery'
                        )
                      }
                      className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-xs border border-[#D1D5DB] rounded bg-white text-[#1F2937] focus:outline-none focus:border-[#D1871B]"
                    >
                      <option value="Vault Storage (Singapore)">{t('catalog.optVault')}</option>
                      <option value="Showroom Pickup (45 New Bridge Rd)">
                        {t('catalog.optShowroom')}
                      </option>
                      <option value="Insured Delivery">{t('catalog.optCourier')}</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <span className="text-xs text-[#6B7280] block">{t('catalog.liveExecPrice')}</span>
                    <span className="text-xl font-mono font-bold text-[#D1871B] tabular-nums">
                      {formatMoney(getProductPriceUSD(selectedProduct))}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      addToCart(selectedProduct, 1, fulfillmentChoice);
                      setSelectedProduct(null);
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 min-h-[44px] bg-[#D1871B] hover:bg-[#B87312] text-white font-bold text-sm rounded transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    <span>{t('catalog.addToOrder')}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-[#6B7280]">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{t('catalog.assuranceNote')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
