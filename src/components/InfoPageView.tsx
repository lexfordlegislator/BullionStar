import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  Newspaper,
  Quote,
  Search,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useBullion } from '../context/BullionContext';
import { INFO_PAGES, InfoCtaAction } from '../data/infoPages';
import { FOOTER_STRUCTURE, getInfoStrings } from '../data/infoPagesTranslations';
import { InfoPageSlug } from '../types/bullion';
import { BullionStarLogo } from './BullionStarLogo';

export const InfoPageView: React.FC = () => {
  const {
    activeInfoPage,
    openInfoPage,
    setView,
    setCatalogFilter,
    openAuthModal,
    scrollToContact,
    language,
    pushToast,
  } = useBullion();

  const i18n = getInfoStrings(language);
  const page = INFO_PAGES[activeInfoPage] || INFO_PAGES['about-us'];
  const pageTitle = i18n.pages[page.slug] || page.slug;

  const categoryLabel =
    page.category === 'getToKnow'
      ? i18n.secGetToKnow
      : page.category === 'collaborate'
      ? i18n.secCollaborate
      : i18n.secProducts;

  const relatedLinks: InfoPageSlug[] = useMemo(() => {
    if (page.category === 'getToKnow') {
      return [...FOOTER_STRUCTURE.getToKnowLeft, ...FOOTER_STRUCTURE.getToKnowRight];
    }
    if (page.category === 'collaborate') {
      return [
        ...FOOTER_STRUCTURE.collaborate,
        'about-us',
        'media-kit',
        'investor-relations',
      ];
    }
    return [...FOOTER_STRUCTURE.productsLeft, ...FOOTER_STRUCTURE.productsRight];
  }, [page.category]);

  // Interactive local states for specialized pages
  const [tableSearch, setTableSearch] = useState('');
  const [selectedChapter, setSelectedChapter] = useState(0);
  const [applyingRole, setApplyingRole] = useState<string | null>(null);
  const [appName, setAppName] = useState('');
  const [appEmail, setAppEmail] = useState('');
  const [appNote, setAppNote] = useState('');
  const [appSubmitted, setAppSubmitted] = useState<string | null>(null);

  const [affName, setAffName] = useState('');
  const [affEmail, setAffEmail] = useState('');
  const [affChannel, setAffChannel] = useState('');
  const [affAudience, setAffAudience] = useState('Financial Newsletter / Blog');
  const [affSubmitted, setAffSubmitted] = useState(false);

  useEffect(() => {
    setTableSearch('');
    setSelectedChapter(0);
    setApplyingRole(null);
    setAppSubmitted(null);
    setAffSubmitted(false);
  }, [activeInfoPage]);

  const handleCta = (action: InfoCtaAction) => {
    switch (action) {
      case 'open-account':
        openAuthModal('signup');
        break;
      case 'catalog':
        setCatalogFilter('All');
        setView('catalog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'catalog-gold':
        setCatalogFilter('Gold');
        setView('catalog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'catalog-silver':
        setCatalogFilter('Silver');
        setView('catalog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'charts':
        setView('charts');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'account':
        setView('account');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'vaults':
        setView('vaults');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'contact':
        scrollToContact();
        break;
    }
  };

  const filteredTableRows = useMemo(() => {
    if (!page.table) return [];
    const q = tableSearch.trim().toLowerCase();
    if (!q) return page.table.rows;
    return page.table.rows.filter((row) =>
      row.some((cell) => cell.toLowerCase().includes(q))
    );
  }, [page.table, tableSearch]);

  const downloadEbookletSummary = () => {
    if (!page.chapters) return;
    const text = [
      'BULLIONSTAR — GUIDE TO INVESTING IN PHYSICAL GOLD, SILVER & GIA DIAMONDS',
      '========================================================================',
      'Published by BullionStar Pte. Ltd. | 45 New Bridge Road, Singapore',
      'Website: https://bullionstar.in.net | Email: info@bullionstar.in.net',
      '',
      ...page.chapters.flatMap((ch) => [
        `CHAPTER ${ch.number}: ${ch.title.toUpperCase()}`,
        '-'.repeat(Math.min(72, ch.title.length + 12)),
        ch.summary,
        '',
        ...ch.content,
        '',
      ]),
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BullionStar_e-Booklet_Guide_2026.txt';
    a.click();
    URL.revokeObjectURL(url);
    pushToast('e-Booklet Downloaded', 'Saved BullionStar_e-Booklet_Guide_2026.txt.', 'success');
  };

  const handleAffiliateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!affName.trim() || !affEmail.trim() || !affChannel.trim()) return;
    setAffSubmitted(true);
    pushToast(
      'Affiliate Application Received',
      `Our partner desk will review ${affEmail.trim()} within 2 business days.`,
      'success'
    );
  };

  const handleCareerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingRole || !appName.trim() || !appEmail.trim()) return;
    setAppSubmitted(applyingRole);
    pushToast(
      'Application Submitted',
      `Thank you, ${appName.trim()}. Our HR desk logged your interest in ${applyingRole}.`,
      'success'
    );
    setAppName('');
    setAppEmail('');
    setAppNote('');
    setApplyingRole(null);
  };

  return (
    <article className="bg-white min-h-[70vh]">
      {/* Breadcrumb Strip */}
      <div className="bg-[#F3F3F3] border-b border-[#E5E7EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[#555555]">
            <button
              type="button"
              onClick={() => {
                setView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-[#333333] hover:text-[#D1871B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{i18n.backToHome}</span>
            </button>
            <span aria-hidden="true" className="text-[#9CA3AF]">/</span>
            <span className="text-[#6B7280]">{categoryLabel}</span>
            <span aria-hidden="true" className="text-[#9CA3AF]">/</span>
            <span className="font-bold text-[#1F2937]">{pageTitle}</span>
          </nav>

          <a
            href="mailto:info@bullionstar.in.net"
            className="inline-flex items-center gap-1.5 text-[#333333] hover:text-[#D1871B] font-semibold transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#D1871B]" />
            <span>info@bullionstar.in.net</span>
          </a>
        </div>
      </div>

      {/* Warm Amber-Gold Institutional Header Banner */}
      <header className="bg-gradient-to-r from-[#B87312] via-[#D1871B] to-[#C67D15] text-white border-b border-[#A8660E]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FDF6EC] mb-2">
            {categoryLabel}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {pageTitle}
          </h1>
          <p className="text-base sm:text-lg font-medium text-[#FFF8EC] mt-2 max-w-3xl">
            {page.subtitle}
          </p>
          <p className="text-sm text-white/95 mt-3 max-w-3xl leading-relaxed">
            {page.summary}
          </p>
        </div>
      </header>

      {/* Highlights Strip */}
      <section className="border-b border-[#E5E7EB] bg-[#F7F7F7]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {page.highlights.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-[#E5E7EB] rounded px-4 py-3.5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7280]">
                {item.label}
              </p>
              <p className="text-lg sm:text-xl font-mono font-bold text-[#1F2937] tabular-nums mt-0.5">
                {item.value}
              </p>
              {item.note && (
                <p className="text-[11px] text-[#D1871B] font-medium mt-0.5">{item.note}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Main Content + Right Sidebar */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8 min-w-0">
          {/* Interactive Timeline (Milestones) */}
          {page.timeline && (
            <div className="space-y-4">
              <h2 className="text-xl font-serif font-bold text-[#1F2937] border-b border-[#E5E7EB] pb-2">
                Chronological Timeline
              </h2>
              <div className="space-y-4">
                {page.timeline.map((step) => (
                  <div
                    key={step.year}
                    className="flex gap-4 sm:gap-5 bg-white border border-[#E5E7EB] rounded p-4 sm:p-5"
                  >
                    <div className="w-16 sm:w-20 shrink-0">
                      <span className="inline-block px-2.5 py-1 rounded bg-[#FDF6EC] border border-[#E5A93B]/60 text-[#B87312] font-mono text-sm font-bold tabular-nums">
                        {step.year}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-[#1F2937]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#555555] mt-1 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Leadership & Specialist Profiles */}
          {page.profiles && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {page.profiles.map((prof) => (
                <div
                  key={prof.name}
                  className="bg-white border border-[#E5E7EB] border-t-4 border-t-[#D1871B] rounded p-5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-[#1F2937]">{prof.name}</h3>
                      <p className="text-xs font-bold text-[#D1871B]">{prof.role}</p>
                    </div>
                    <UserCheck className="w-5 h-5 text-[#D1871B] shrink-0" />
                  </div>
                  <p className="text-[11px] font-mono text-[#6B7280]">
                    {prof.credentials} · {prof.location}
                  </p>
                  <p className="text-sm text-[#555555] leading-relaxed">{prof.bio}</p>
                </div>
              ))}
            </div>
          )}

          {/* Interactive e-Booklet Chapters */}
          {page.chapters && (
            <div className="border border-[#E5E7EB] rounded overflow-hidden bg-white">
              <div className="bg-[#F3F3F3] border-b border-[#E5E7EB] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#D1871B]" />
                  <span className="text-sm font-bold text-[#1F2937]">
                    Interactive Digital Chapters
                  </span>
                </div>
                <button
                  type="button"
                  onClick={downloadEbookletSummary}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D1871B] hover:bg-[#B87312] text-white text-xs font-bold rounded transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{i18n.downloadGuideBtn}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                  {page.chapters.map((ch, idx) => {
                    const active = idx === selectedChapter;
                    return (
                      <button
                        key={ch.number}
                        type="button"
                        onClick={() => setSelectedChapter(idx)}
                        className={`w-full text-left px-4 py-3.5 transition-colors ${
                          active
                            ? 'bg-[#FDF6EC] border-l-4 border-l-[#D1871B]'
                            : 'bg-white hover:bg-[#F7F7F7]'
                        }`}
                      >
                        <div className="text-[11px] font-mono font-bold text-[#D1871B]">
                          Chapter {ch.number}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[#1F2937] mt-0.5 leading-snug">
                          {ch.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="md:col-span-7 p-5 sm:p-6 space-y-3 bg-white">
                  {page.chapters[selectedChapter] && (
                    <>
                      <p className="text-xs font-mono font-bold uppercase text-[#D1871B]">
                        Chapter {page.chapters[selectedChapter].number}
                      </p>
                      <h3 className="font-serif text-xl font-bold text-[#1F2937]">
                        {page.chapters[selectedChapter].title}
                      </h3>
                      <p className="text-sm font-medium text-[#333333] bg-[#FDF6EC] border border-[#E5A93B]/50 rounded p-3">
                        {page.chapters[selectedChapter].summary}
                      </p>
                      <div className="space-y-3 pt-1">
                        {page.chapters[selectedChapter].content.map((p, i) => (
                          <p key={i} className="text-sm text-[#555555] leading-relaxed">
                            {p}
                          </p>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Verified Client Testimonials */}
          {page.testimonials && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {page.testimonials.map((item) => (
                <blockquote
                  key={item.author}
                  className="bg-[#F7F7F7] border border-[#E5E7EB] rounded p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <Quote className="w-6 h-6 text-[#D1871B]" />
                    <p className="text-sm text-[#222222] leading-relaxed italic">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-[#E5E7EB]">
                    <div className="font-bold text-sm text-[#1F2937]">{item.author}</div>
                    <div className="text-xs text-[#6B7280]">
                      {item.role} · {item.location}
                    </div>
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{item.verifiedTag}</span>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          )}

          {/* News & Press Highlights */}
          {page.newsItems && (
            <div className="space-y-4">
              {page.newsItems.map((n) => (
                <div
                  key={n.headline}
                  className="bg-white border border-[#E5E7EB] hover:border-[#D1871B] rounded p-5 transition-colors space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#D1871B]">
                      <Newspaper className="w-3.5 h-3.5" />
                      <span>{n.outlet}</span>
                    </span>
                    <span className="font-mono text-[#6B7280]">{n.date}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1F2937]">{n.headline}</h3>
                  <p className="text-sm text-[#555555] leading-relaxed">{n.summary}</p>
                </div>
              ))}
            </div>
          )}

          {/* Media Kit Asset Downloads */}
          {page.hasMediaKit && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="border border-[#E5E7EB] rounded overflow-hidden bg-white flex flex-col justify-between">
                <div className="p-8 bg-white border-b border-[#E5E7EB] flex items-center justify-center min-h-[140px]">
                  <BullionStarLogo variant="light" size="md" />
                </div>
                <div className="p-4 flex items-center justify-between gap-3 bg-[#F7F7F7]">
                  <div>
                    <div className="text-xs font-bold text-[#1F2937]">Primary Light Background Logo</div>
                    <div className="text-[11px] text-[#6B7280]">SVG Vector / Favicon</div>
                  </div>
                  <a
                    href="/favicon.svg"
                    download="bullionstar-emblem.svg"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D1871B] hover:bg-[#B87312] text-white text-xs font-bold rounded shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>SVG</span>
                  </a>
                </div>
              </div>

              <div className="border border-[#E5E7EB] rounded overflow-hidden bg-white flex flex-col justify-between">
                <div className="p-8 bg-[#1F2937] border-b border-[#E5E7EB] flex items-center justify-center min-h-[140px]">
                  <img
                    src="/logo.png"
                    alt="BullionStar Official Brand Logo PNG"
                    className="max-h-14 w-auto object-contain"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3 bg-[#F7F7F7]">
                  <div>
                    <div className="text-xs font-bold text-[#1F2937]">Official Email / Dark Header PNG</div>
                    <div className="text-[11px] text-[#6B7280]">High-res Transparent PNG</div>
                  </div>
                  <a
                    href="/logo.png"
                    download="bullionstar-logo.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D1871B] hover:bg-[#B87312] text-white text-xs font-bold rounded shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PNG</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Open Roles (Careers) */}
          {page.openRoles && (
            <div className="space-y-4">
              <h2 className="text-xl font-serif font-bold text-[#1F2937] border-b border-[#E5E7EB] pb-2">
                Current Open Positions
              </h2>
              {appSubmitted && (
                <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded p-4 text-xs sm:text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>
                    Application logged for <strong>{appSubmitted}</strong>. You may also attach your CV directly to{' '}
                    <a href="mailto:info@bullionstar.in.net" className="underline font-bold">
                      info@bullionstar.in.net
                    </a>
                    .
                  </span>
                </div>
              )}
              <div className="space-y-3.5">
                {page.openRoles.map((role) => (
                  <div
                    key={role.title}
                    className="bg-white border border-[#E5E7EB] rounded p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold text-[#1F2937] flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-[#D1871B] shrink-0" />
                          <span>{role.title}</span>
                        </h3>
                        <p className="text-xs text-[#6B7280] mt-1">
                          {role.department} · {role.location} · {role.type}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setApplyingRole(role.title)}
                        className="px-3.5 py-2 bg-[#D1871B] hover:bg-[#B87312] text-white text-xs font-bold rounded transition-colors shrink-0"
                      >
                        Apply Now
                      </button>
                    </div>
                    <p className="text-sm text-[#555555] leading-relaxed">{role.summary}</p>
                    {applyingRole === role.title && (
                      <form
                        onSubmit={handleCareerSubmit}
                        className="mt-3 pt-4 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 gap-3"
                      >
                        <input
                          type="text"
                          required
                          placeholder="Full Name *"
                          value={appName}
                          onChange={(e) => setAppName(e.target.value)}
                          className="px-3 py-2 text-sm border border-[#D1D5DB] rounded focus:outline-none focus:border-[#D1871B]"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Email Address *"
                          value={appEmail}
                          onChange={(e) => setAppEmail(e.target.value)}
                          className="px-3 py-2 text-sm border border-[#D1D5DB] rounded focus:outline-none focus:border-[#D1871B]"
                        />
                        <textarea
                          rows={2}
                          placeholder="Brief experience summary or LinkedIn URL..."
                          value={appNote}
                          onChange={(e) => setAppNote(e.target.value)}
                          className="sm:col-span-2 px-3 py-2 text-sm border border-[#D1D5DB] rounded focus:outline-none focus:border-[#D1871B]"
                        />
                        <div className="sm:col-span-2 flex items-center gap-2">
                          <button
                            type="submit"
                            className="px-4 py-2 bg-[#D1871B] hover:bg-[#B87312] text-white text-xs font-bold rounded"
                          >
                            Submit Application
                          </button>
                          <button
                            type="button"
                            onClick={() => setApplyingRole(null)}
                            className="px-3 py-2 border border-[#D1D5DB] text-[#555555] text-xs font-semibold rounded hover:bg-[#F7F7F7]"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Institutional Data Table (Governance, US Shipping, IRA, Affiliate Tiers, 50-State US Sales Tax) */}
          {page.table && (
            <div className="border border-[#E5E7EB] rounded overflow-hidden bg-white">
              <div className="bg-[#F3F3F3] border-b border-[#E5E7EB] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-sm sm:text-base font-bold text-[#1F2937]">
                  {page.table.title}
                </h2>
                {page.table.searchable && (
                  <div className="relative w-full sm:w-72">
                    <Search className="w-3.5 h-3.5 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={tableSearch}
                      onChange={(e) => setTableSearch(e.target.value)}
                      placeholder={i18n.searchStatesPlaceholder}
                      className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-[#D1D5DB] rounded focus:outline-none focus:border-[#D1871B]"
                    />
                  </div>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm">
                  <thead className="bg-[#F7F7F7] border-b border-[#E5E7EB] text-[#333333]">
                    <tr>
                      {page.table.headers.map((h) => (
                        <th key={h} className="text-left py-2.5 px-4 font-bold whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {filteredTableRows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={page.table.headers.length}
                          className="py-8 px-4 text-center text-xs text-[#6B7280]"
                        >
                          No matching entries found for “{tableSearch}”.
                        </td>
                      </tr>
                    ) : (
                      filteredTableRows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#FDF6EC]/50 transition-colors">
                          {row.map((cell, cIdx) => {
                            const isExempt = cell === 'Exempt' || cell === 'No State Sales Tax';
                            const isCond = cell === 'Conditional' || cell === 'Taxable / Conditional';
                            const isTaxable = cell === 'Taxable';
                            return (
                              <td
                                key={cIdx}
                                className={`py-2.5 px-4 ${
                                  cIdx === 0 ? 'font-bold text-[#1F2937] whitespace-nowrap' : 'text-[#555555]'
                                }`}
                              >
                                {page.table?.searchable && cIdx === 1 ? (
                                  <span
                                    className={`inline-block px-2 py-0.5 rounded-sm text-[11px] font-bold border ${
                                      isExempt
                                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                        : isCond
                                        ? 'bg-[#FDF6EC] border-[#E5A93B]/60 text-[#B87312]'
                                        : isTaxable
                                        ? 'bg-rose-50 border-rose-200 text-rose-700'
                                        : 'bg-[#F7F7F7] border-[#E5E7EB] text-[#333333]'
                                    }`}
                                  >
                                    {cell}
                                  </span>
                                ) : (
                                  cell
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              {page.table.footnote && (
                <p className="bg-[#F7F7F7] border-t border-[#E5E7EB] px-5 py-3 text-[11px] text-[#6B7280]">
                  {page.table.footnote}
                </p>
              )}
            </div>
          )}

          {/* Affiliate Application Form */}
          {page.hasAffiliateForm && (
            <div className="bg-[#F7F7F7] border border-[#E5E7EB] border-t-4 border-t-[#D1871B] rounded p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#1F2937]">
                  Apply to Become an Affiliate Partner
                </h2>
                <p className="text-xs sm:text-sm text-[#555555] mt-1">
                  Receive your unique tracking link, creative media kit, and direct partner manager contact.
                </p>
              </div>
              {affSubmitted ? (
                <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded p-4 text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>
                    Thank you, <strong>{affName}</strong>! Your affiliate application has been registered. Our partnerships desk will reach out to <strong>{affEmail}</strong> shortly.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleAffiliateSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1">
                      Full Name / Company *
                    </label>
                    <input
                      type="text"
                      required
                      value={affName}
                      onChange={(e) => setAffName(e.target.value)}
                      placeholder="e.g. Global Macro Research"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded focus:outline-none focus:border-[#D1871B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1">
                      Partner Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={affEmail}
                      onChange={(e) => setAffEmail(e.target.value)}
                      placeholder="partners@yourdomain.com"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded focus:outline-none focus:border-[#D1871B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1">
                      Website / Channel URL *
                    </label>
                    <input
                      type="text"
                      required
                      value={affChannel}
                      onChange={(e) => setAffChannel(e.target.value)}
                      placeholder="https://yourdomain.com"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded focus:outline-none focus:border-[#D1871B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1">
                      Primary Audience Type
                    </label>
                    <select
                      value={affAudience}
                      onChange={(e) => setAffAudience(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded focus:outline-none focus:border-[#D1871B]"
                    >
                      <option>Financial Newsletter / Blog</option>
                      <option>Family Office / Wealth Advisory</option>
                      <option>YouTube / Podcast Media</option>
                      <option>Cryptocurrency & Macro Community</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#D1871B] hover:bg-[#B87312] text-white text-sm font-bold rounded transition-colors"
                    >
                      Submit Affiliate Application
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Structured Content Sections */}
          {page.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F2937] border-b border-[#E5E7EB] pb-2">
                {sec.heading}
              </h2>
              {sec.paragraphs?.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] text-[#333333] leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2.5 pt-1">
                  {sec.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#333333] leading-relaxed">
                      <ShieldCheck className="w-4 h-4 text-[#D1871B] shrink-0 mt-1" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.steps && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {sec.steps.map((s, idx) => (
                    <div
                      key={s.title}
                      className="bg-[#F7F7F7] border border-[#E5E7EB] rounded p-4 space-y-1.5"
                    >
                      <span className="inline-block text-[11px] font-mono font-bold text-[#D1871B]">
                        STEP 0{idx + 1}
                      </span>
                      <h3 className="text-sm font-bold text-[#1F2937]">{s.title}</h3>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">{s.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Bottom Action Banner */}
          <div className="bg-[#FDF6EC] border border-[#E5A93B]/60 rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#1F2937]">
                Ready to take the next step with BullionStar?
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] mt-1">
                Open a segregated vault account online in minutes or speak with our Singapore advisory desk.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => handleCta(page.primaryCta.action)}
                className="px-4 py-2.5 bg-[#D1871B] hover:bg-[#B87312] text-white text-xs sm:text-sm font-bold rounded transition-colors inline-flex items-center gap-1.5"
              >
                <span>{i18n[page.primaryCta.labelKey]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleCta(page.secondaryCta.action)}
                className="px-4 py-2.5 bg-white hover:bg-[#F7F7F7] border border-[#D1871B] text-[#D1871B] text-xs sm:text-sm font-bold rounded transition-colors"
              >
                {i18n[page.secondaryCta.labelKey]}
              </button>
            </div>
          </div>
        </div>

        {/* Right Sticky Navigation Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-36 min-w-0">
          <div className="bg-white border border-[#E5E7EB] rounded overflow-hidden">
            <div className="bg-[#F3F3F3] border-b border-[#E5E7EB] px-4 py-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#D1871B]">
                {i18n.relatedPages}
              </h3>
            </div>
            <nav className="divide-y divide-[#E5E7EB]">
              {relatedLinks.map((slug) => {
                const isActive = slug === page.slug;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => openInfoPage(slug)}
                    className={`w-full text-left px-4 py-2.5 text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors ${
                      isActive
                        ? 'bg-[#FDF6EC] text-[#D1871B] font-bold border-l-4 border-l-[#D1871B]'
                        : 'text-[#333333] hover:bg-[#F7F7F7] hover:text-[#D1871B]'
                    }`}
                  >
                    <span>{i18n.pages[slug]}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="bg-[#F3F3F3] border border-[#E5E7EB] rounded p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#1F2937]">{i18n.custodyDeskLabel}</h3>
            <p className="text-xs text-[#555555] leading-relaxed">{i18n.custodyDeskNote}</p>
            <a
              href="mailto:info@bullionstar.in.net"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#D1871B] hover:text-[#B87312]"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>info@bullionstar.in.net</span>
            </a>
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleCta(page.primaryCta.action)}
                className="w-full py-2.5 px-4 bg-[#D1871B] hover:bg-[#B87312] text-white text-xs font-bold rounded transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>{i18n[page.primaryCta.labelKey]}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={scrollToContact}
                className="w-full py-2.5 px-4 bg-white hover:bg-[#FDF6EC] border border-[#D1871B] text-[#D1871B] text-xs font-bold rounded transition-colors"
              >
                {i18n.contactDeskBtn}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
};
