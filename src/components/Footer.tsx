import React from 'react';
import { Globe, Mail } from 'lucide-react';
import { useBullion } from '../context/BullionContext';
import { FOOTER_STRUCTURE, getInfoStrings } from '../data/infoPagesTranslations';
import { SUPPORTED_LANGUAGES } from '../data/translations';
import { InfoPageSlug, LanguageCode } from '../types/bullion';
import { BullionStarLogo } from './BullionStarLogo';

export const Footer: React.FC = () => {
  const { openInfoPage, openHiddenAdmin, language, setLanguage, t } = useBullion();
  const i18n = getInfoStrings(language);

  const renderLink = (slug: InfoPageSlug) => (
    <li key={slug}>
      <button
        type="button"
        onClick={() => openInfoPage(slug)}
        className="text-left text-[13px] text-[#333333] hover:text-[#D1871B] transition-colors leading-snug"
      >
        {i18n.pages[slug]}
      </button>
    </li>
  );

  return (
    <footer className="bg-[#F3F3F3] text-[#333333] border-t border-[#E5E7EB] no-print">
      {/* Main 3-Section Institutional Footer */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
        {/* Section 1: Get to Know Us (2 sub-columns) */}
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-[#D1871B] mb-4 tracking-wide">
            {i18n.secGetToKnow}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
            <ul className="space-y-2.5">
              {FOOTER_STRUCTURE.getToKnowLeft.map(renderLink)}
            </ul>
            <ul className="space-y-2.5">
              {FOOTER_STRUCTURE.getToKnowRight.map(renderLink)}
            </ul>
          </div>
        </div>

        {/* Section 2: Collaborate with Us + Connect with Us */}
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-[#D1871B] mb-4 tracking-wide">
            {i18n.secCollaborate}
          </h3>
          <ul className="space-y-2.5">
            {FOOTER_STRUCTURE.collaborate.map(renderLink)}
          </ul>

          {/* Connect with Us Social Media Block */}
          <div className="mt-7">
            <h3 className="text-sm font-bold text-[#D1871B] mb-3.5 tracking-wide">
              {i18n.secConnect}
            </h3>
            <div className="flex flex-wrap items-center gap-2.5">
              {/* 1. X (Twitter) */}
              <a
                href="https://x.com/BullionStar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BullionStar on X (Twitter)"
                title="X (Twitter)"
                className="w-9 h-9 rounded-lg bg-[#000000] text-white flex items-center justify-center shrink-0 hover:opacity-90 hover:scale-105 transition-transform duration-150 shadow-xs"
              >
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* 2. Telegram */}
              <a
                href="https://t.me/BullionStar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BullionStar on Telegram"
                title="Telegram"
                className="w-9 h-9 rounded-lg bg-[#2AABEE] text-white flex items-center justify-center shrink-0 hover:opacity-90 hover:scale-105 transition-transform duration-150 shadow-xs"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current -ml-0.5" aria-hidden="true">
                  <path d="M21.944 4.306a1.15 1.15 0 0 0-1.224-.176L2.64 11.17a1.1 1.1 0 0 0 .06 2.067l4.66 1.488 1.79 5.56a1.05 1.05 0 0 0 1.74.43l2.63-2.55 4.82 3.55a1.15 1.15 0 0 0 1.8-.69l2.7-15.48a1.15 1.15 0 0 0-.296-1.239ZM9.53 14.37l8.42-5.24c.19-.12.39.13.22.28l-6.94 6.27-.27 3.07-1.43-4.38Z" />
                </svg>
              </a>

              {/* 3. Instagram */}
              <a
                href="https://www.instagram.com/bullionstar/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BullionStar on Instagram"
                title="Instagram"
                className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0 hover:opacity-90 hover:scale-105 transition-transform duration-150 shadow-xs"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* 4. Facebook */}
              <a
                href="https://web.facebook.com/bullionstar?_rdc=1&_rdr#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BullionStar on Facebook"
                title="Facebook"
                className="w-9 h-9 rounded-lg bg-[#1877F2] text-white flex items-center justify-center shrink-0 hover:opacity-90 hover:scale-105 transition-transform duration-150 shadow-xs"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.7c0-.93.26-1.56 1.59-1.56h1.7V3.28A22.7 22.7 0 0 0 14.3 3c-2.46 0-4.15 1.5-4.15 4.26v2.54H7.35V13h2.8v8h3.35Z" />
                </svg>
              </a>

              {/* 5. YouTube */}
              <a
                href="https://www.youtube.com/@bullionstar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BullionStar on YouTube"
                title="YouTube"
                className="w-9 h-9 rounded-lg bg-[#FF0000] text-white flex items-center justify-center shrink-0 hover:opacity-90 hover:scale-105 transition-transform duration-150 shadow-xs"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M9.75 7.5v9l7.5-4.5-7.5-4.5Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#E5E7EB] space-y-2 text-xs text-[#555555]">
            <p className="leading-relaxed">{t('footer.brandDesc')}</p>
            <a
              href="mailto:info@bullionstar.in.net"
              className="inline-flex items-center gap-1.5 font-bold text-[#D1871B] hover:text-[#B87312] transition-colors pt-1"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>info@bullionstar.in.net</span>
            </a>
          </div>
        </div>

        {/* Section 3: BullionStar Products (2 sub-columns) */}
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-[#D1871B] mb-4 tracking-wide">
            {i18n.secProducts}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
            <ul className="space-y-2.5">
              {FOOTER_STRUCTURE.productsLeft.map(renderLink)}
            </ul>
            <ul className="space-y-2.5">
              {FOOTER_STRUCTURE.productsRight.map(renderLink)}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Brand, Language & Copyright Strip */}
      <div className="bg-white border-t border-[#E5E7EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#555555]">
          <div className="flex flex-wrap items-center gap-4">
            <BullionStarLogo variant="light" size="sm" />
            <span onDoubleClick={openHiddenAdmin} className="select-none text-[#6B7280]">
              {t('footer.copyright')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#6B7280] hidden md:inline">{t('footer.locationTag')}</span>
            <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#F3F3F3] border border-[#E5E7EB] text-xs text-[#333333]">
              <Globe className="w-3.5 h-3.5 text-[#D1871B] shrink-0" />
              <span className="text-[#6B7280]">{t('footer.languageLabel')}</span>
              <select
                aria-label={t('footer.languageLabel')}
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-[#333333] font-bold focus:outline-none cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-white text-[#333333]">
                    {l.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>
    </footer>
  );
};
