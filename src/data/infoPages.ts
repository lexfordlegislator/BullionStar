import { InfoPageSlug } from '../types/bullion';

export type InfoCtaAction =
  | 'open-account'
  | 'catalog'
  | 'catalog-gold'
  | 'catalog-silver'
  | 'charts'
  | 'account'
  | 'vaults'
  | 'contact';

export interface InfoHighlight {
  label: string;
  value: string;
  note?: string;
}

export interface InfoSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; detail: string }[];
}

export interface InfoTimelineItem {
  year: string;
  title: string;
  detail: string;
}

export interface InfoProfile {
  name: string;
  role: string;
  location: string;
  credentials: string;
  bio: string;
}

export interface InfoChapter {
  number: string;
  title: string;
  summary: string;
  content: string[];
}

export interface InfoTestimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
  verifiedTag: string;
}

export interface InfoTableConfig {
  title: string;
  headers: string[];
  rows: string[][];
  searchable?: boolean;
  footnote?: string;
}

export interface InfoNewsItem {
  outlet: string;
  date: string;
  headline: string;
  summary: string;
}

export interface InfoJobRole {
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
}

export interface InfoPageData {
  slug: InfoPageSlug;
  category: 'getToKnow' | 'collaborate' | 'products';
  subtitle: string;
  summary: string;
  highlights: InfoHighlight[];
  sections: InfoSection[];
  timeline?: InfoTimelineItem[];
  profiles?: InfoProfile[];
  chapters?: InfoChapter[];
  testimonials?: InfoTestimonial[];
  table?: InfoTableConfig;
  newsItems?: InfoNewsItem[];
  openRoles?: InfoJobRole[];
  hasMediaKit?: boolean;
  hasAffiliateForm?: boolean;
  primaryCta: { labelKey: 'openAccountBtn' | 'exploreCatalogBtn' | 'viewChartsBtn' | 'launchPortalBtn' | 'contactDeskBtn'; action: InfoCtaAction };
  secondaryCta: { labelKey: 'openAccountBtn' | 'exploreCatalogBtn' | 'viewChartsBtn' | 'launchPortalBtn' | 'contactDeskBtn'; action: InfoCtaAction };
}

export const INFO_PAGES: Record<InfoPageSlug, InfoPageData> = {
  'about-us': {
    slug: 'about-us',
    category: 'getToKnow',
    subtitle: 'Independent Non-Bank Bullion Dealer & Segregated Vault Depository',
    summary:
      'Founded to give private individuals, family offices, and institutions direct legal ownership of physical precious metals and GIA-certified diamonds outside the fractional banking system.',
    highlights: [
      { label: 'Allocation Standard', value: '100%', note: 'Direct title & serial numbers' },
      { label: 'Singapore IPM GST', value: '0%', note: 'Tax-free investment bullion' },
      { label: 'Independent Audits', value: 'Semi-Annual', note: 'Bureau Veritas & BDO LLP' },
      { label: 'Insurance Coverage', value: 'All-Risks', note: 'Underwritten at Lloyd’s' },
    ],
    sections: [
      {
        heading: 'Our Mission & Non-Bank Independence',
        paragraphs: [
          'BullionStar operates as a fully independent bullion dealer, precious metals exchange, and high-security vault depository headquartered at 45 New Bridge Road in Singapore. Unlike exchange-traded funds or bank metal accounts that introduce multi-layered counterparty risk, every bar, coin, and certified diamond stored with BullionStar is legally owned outright by the client.',
          'Our vault custody model is engineered around verifiable transparency: serial-numbered bar allocation, high-resolution intake photography, mandatory 6-digit email OTP authorization on every client transaction, and unrestricted physical release or armored delivery worldwide.',
        ],
      },
      {
        heading: 'Core Institutional Pillars',
        bullets: [
          'Direct Legal Title: BullionStar holds client metals purely as bailee—never on our corporate balance sheet and never pledged, leased, or rehypothecated.',
          'Singapore Tax Advantage: Since Singapore exempted Investment Precious Metals (IPM) from Goods and Services Tax (GST), investors acquire LBMA gold, silver, and platinum completely tax-free.',
          'Multi-Jurisdiction Fulfillment: Inventory and logistics coverage across Singapore, New Zealand, and the United States with insured door-to-door armored shipping.',
          'Five-Method Independent Audits: Physical bar-list reconciliation, ultrasonic XRF thickness testing, serial audits, live photography, and external CPA verification.',
        ],
      },
    ],
    primaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
    secondaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
  },

  milestones: {
    slug: 'milestones',
    category: 'getToKnow',
    subtitle: 'Over a Decade of Bullion Exchange & Vault Innovation',
    summary:
      'From our founding showroom in Singapore following the IPM GST exemption to global multi-currency settlement and real-time digital custody tools.',
    highlights: [
      { label: 'Founded', value: '2012', note: 'Singapore UEN 201217896W' },
      { label: 'Global Clients', value: '120,000+', note: 'Across 100+ countries' },
      { label: 'Vault Capacity', value: 'Tier-4', note: 'Purpose-built bullion vaults' },
      { label: 'Audit Discrepancies', value: 'Zero', note: 'Consecutive verified audits' },
    ],
    timeline: [
      {
        year: '2012',
        title: 'Company Incorporation Following Singapore GST Exemption',
        detail: 'BullionStar Pte. Ltd. was established in Singapore immediately after Investment Precious Metals (IPM) became exempt from Goods and Services Tax.',
      },
      {
        year: '2014',
        title: 'Flagship Bullion Center & Vault Opening',
        detail: 'Opened our combined showroom, bullion shop, and integrated physical depository at 45 New Bridge Road featuring biometric access control and ultrasonic assay labs.',
      },
      {
        year: '2016',
        title: 'Launch of Bullion Savings Program & Online Vault Verification',
        detail: 'Introduced fractional gram savings backed 100% by physical bars alongside online bar-list inspection and photographic proof of custody.',
      },
      {
        year: '2019',
        title: 'New Zealand & International Vault Expansion',
        detail: 'Expanded our global bullion distribution network with non-bank vaulting partners and armored logistics corridors into New Zealand, Europe, and North America.',
      },
      {
        year: '2022',
        title: 'Multi-Currency Cash & Crypto Bullion Settlement',
        detail: 'Integrated seamless wire transfers in USD, SGD, EUR, GBP, CHF, and AUD alongside direct Bitcoin and stablecoin rate-lock purchasing.',
      },
      {
        year: '2025',
        title: 'GIA Diamond Custody & Armored Global Release Portal',
        detail: 'Expanded institutional custody to include GIA-certified natural investment diamonds with digital dossiers, OTP-gated metal release requests, and instant automated transaction notifications.',
      },
    ],
    sections: [
      {
        heading: 'Built for Multi-Generational Preservation',
        paragraphs: [
          'Every product enhancement at BullionStar is designed around one principle: reducing friction between digital portfolio convenience and absolute physical control. Clients can monitor live spot valuations, inspect assay certificates, and authorize physical delivery from anywhere in the world.',
        ],
      },
    ],
    primaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
    secondaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
  },

  faces: {
    slug: 'faces',
    category: 'getToKnow',
    subtitle: 'Meet the Specialists Safeguarding Your Physical Assets',
    summary:
      'Behind every sealed bullion bar and verified custody certificate is a dedicated team of assayers, security engineers, compliance officers, and client advisors.',
    highlights: [
      { label: 'Team Specialists', value: '85+', note: 'Singapore & international' },
      { label: 'Avg. Tenure', value: '7.4 yrs', note: 'Bullion & custody experts' },
      { label: 'Languages Spoken', value: '8+', note: 'Global client desk support' },
      { label: 'Security Clearance', value: '100%', note: 'Bonded vault personnel' },
    ],
    profiles: [
      {
        name: 'Marcus Lim',
        role: 'Director of Vault Operations',
        location: 'Singapore HQ',
        credentials: 'PSP Certified · 18 yrs Precious Metals Logistics',
        bio: 'Oversees biometric vault entry protocols, dual-custody bar movements, armored courier handovers, and semi-annual Bureau Veritas reconciliations.',
      },
      {
        name: 'Dr. Elena Lindqvist',
        role: 'Chief Bullion Assayer & GIA Gemologist',
        location: 'Singapore Assay Lab',
        credentials: 'GIA Graduate Gemologist · M.Sc. Metallurgy',
        bio: 'Leads ultrasonic XRF precious metals authentication for physical client deposits and inspects every GIA-certified investment diamond prior to vault sealing.',
      },
      {
        name: 'David Tan',
        role: 'Head of Compliance & AML Governance',
        location: 'Singapore HQ',
        credentials: 'ACAMS · MAS PSPM Act Specialist',
        bio: 'Ensures strict adherence to Singapore Precious Stones and Precious Metals regulations, cross-border KYC/AML standards, and client privacy safeguards.',
      },
      {
        name: 'Sophia Chen',
        role: 'Senior Private Wealth Advisor',
        location: 'Singapore & APAC Desk',
        credentials: 'CFA Charterholder · Family Office Advisory',
        bio: 'Advises high-net-worth families, trusts, and corporate treasuries on physical bullion allocation, tax-efficient storage jurisdiction selection, and liquidity execution.',
      },
    ],
    sections: [
      {
        heading: 'Accountability You Can Visit in Person',
        paragraphs: [
          'Unlike anonymous online brokerages, BullionStar welcomes clients to our 45 New Bridge Road showroom to meet our custody team, witness ultrasonic bar testing firsthand, and inspect allocated bullion appointments by schedule.',
        ],
      },
    ],
    primaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
    secondaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
  },

  ebooklet: {
    slug: 'ebooklet',
    category: 'getToKnow',
    subtitle: 'Guide to Investing in Physical Gold, Silver & GIA Diamonds',
    summary:
      'An educational digital guide covering allocated vs. unallocated ownership, refinery standards, vault auditing, storage taxation, and portfolio sizing.',
    highlights: [
      { label: 'Core Chapters', value: '5', note: 'Complete beginner-to-institutional' },
      { label: 'Reading Time', value: '18 min', note: 'Concise reference format' },
      { label: 'Edition', value: '2026', note: 'Updated IPM & IRA rules' },
      { label: 'Access', value: 'Free', note: 'Read online or download' },
    ],
    chapters: [
      {
        number: '01',
        title: 'Why Physical Precious Metals Belong Outside the Banking System',
        summary: 'Understanding counterparty risk, sovereign debt cycles, and monetary purchasing power over long horizons.',
        content: [
          'Gold and silver have functioned as borderless stores of value for more than five millennia because they carry no issuer liability. When held in physical form with direct legal title, bullion cannot default or be diluted by central bank balance-sheet expansion.',
          'Institutional allocators commonly hold 5% to 20% of liquid reserves in physical precious metals to hedge equity drawdowns, currency devaluation, and banking stress.',
        ],
      },
      {
        number: '02',
        title: 'Allocated vs. Unallocated Bullion Ownership',
        summary: 'The crucial legal difference between owning specific serial-numbered bars and holding a general creditor claim.',
        content: [
          'In an unallocated pool account, your metals remain on the bank or dealer’s balance sheet as an unsecured liability. In the event of insolvency, clients become general creditors.',
          'In a segregated allocated account at BullionStar, specific bars stamped with refiner logos and unique serial numbers belong exclusively to you under bailment law—verifiable via certificates and vault photographs.',
        ],
      },
      {
        number: '03',
        title: 'Selecting Between Gold Bars, Silver Bars & Sovereign Coins',
        summary: 'Balancing low fabrication premiums against fractional liquidity and government legal-tender recognition.',
        content: [
          'Cast kilobars (1 kg gold, 100 oz / 15 kg silver) deliver the lowest cost per ounce over spot price for larger wealth allocations. Minted bars and sovereign coins (Maple Leaf, Eagle, Kangaroo, Britannia) provide smaller denominations ideal for flexible gifting or partial liquidation.',
        ],
      },
      {
        number: '04',
        title: 'GIA-Certified Natural Investment Diamonds',
        summary: 'How high-density portable wealth complements precious metals in private custody.',
        content: [
          'Top-tier GIA-certified diamonds (D–F color, IF–VVS1 clarity, Excellent cut) pack extraordinary value into minimal physical volume. Each stone stored with BullionStar is laser-inscribed on the girdle and matched against its official GIA dossier prior to vault sealing.',
        ],
      },
      {
        number: '05',
        title: 'Storage Security, Audits, and Tax Optimization',
        summary: 'Leveraging GST-free jurisdictions, all-risks specie insurance, and physical release protocols.',
        content: [
          'Singapore’s exemption of investment-grade bullion from GST enables investors to enter and exit physical positions with minimal friction. Pair jurisdictional neutrality with independent semi-annual physical audits and dual-factor OTP withdrawal authorizations for durable protection.',
        ],
      },
    ],
    sections: [
      {
        heading: 'How to Use This Reference',
        paragraphs: [
          'Select any chapter above to read the complete briefing online, or use the download button in the right panel to save a plain-text copy for offline review with your family office or financial advisor.',
        ],
      },
    ],
    primaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
    secondaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
  },

  testimonials: {
    slug: 'testimonials',
    category: 'getToKnow',
    subtitle: 'Verified Perspectives From Private & Institutional Vault Clients',
    summary:
      'Hear from family offices, international entrepreneurs, and private investors who rely on BullionStar for allocated physical precious metals and GIA diamond custody.',
    highlights: [
      { label: 'Client Satisfaction', value: '4.9 / 5', note: 'Verified post-settlement score' },
      { label: 'Repeat Depositors', value: '82%', note: 'Multi-year vault clients' },
      { label: 'Nationalities Served', value: '100+', note: 'Global custody footprint' },
      { label: 'Support Response', value: '< 2 hrs', note: 'During Singapore desk hours' },
    ],
    testimonials: [
      {
        quote: 'Having direct serial numbers, high-resolution vault photographs, and zero GST on LBMA gold bars made relocating a portion of our family office reserve to Singapore effortless.',
        author: 'Henrik B.',
        role: 'Managing Principal, Family Office',
        location: 'Zurich, Switzerland',
        verifiedTag: 'Verified Allocated Vault Client',
      },
      {
        quote: 'The 6-digit OTP gate on every withdrawal and physical metal release request gives me institutional peace of mind. Customer service answered my wire settlement question within twenty minutes.',
        author: 'Rachel T.',
        role: 'Private Equity Partner',
        location: 'Singapore',
        verifiedTag: 'Verified Multi-Currency Account',
      },
      {
        quote: 'I transitioned from paper gold ETFs to physical kilobars stored inside BullionStar. Buying with Bitcoin at a locked rate and receiving instant email confirmations was remarkably smooth.',
        author: 'Daniel K.',
        role: 'Technology Founder',
        location: 'Austin, Texas',
        verifiedTag: 'Verified Crypto-to-Bullion Buyer',
      },
      {
        quote: 'During our annual visit to Singapore, we toured 45 New Bridge Road and inspected our GIA-certified diamonds and PAMP bars in person. True professionalism and transparency.',
        author: 'Meera N.',
        role: 'Independent Physician',
        location: 'London, United Kingdom',
        verifiedTag: 'Verified Depository Holder',
      },
    ],
    sections: [
      {
        heading: 'Independent Feedback Built on Execution',
        paragraphs: [
          'Every deposit, trade confirmation, and physical handover is logged transparently in your client portal with immutable reference IDs and automated email notifications so you never have to guess the status of an instruction.',
        ],
      },
    ],
    primaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
    secondaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
  },

  'in-the-news': {
    slug: 'in-the-news',
    category: 'getToKnow',
    subtitle: 'Press Coverage, Market Research & Media Mentions',
    summary:
      'Selected press releases, central bank gold-flow research notes, and international media features highlighting BullionStar’s physical bullion market analysis.',
    highlights: [
      { label: 'Published Research', value: '300+', note: 'Gold & macro briefings' },
      { label: 'Global Citations', value: '50+', note: 'Financial news outlets' },
      { label: 'Press Desk SLA', value: 'Same Day', note: 'Media data & quotes' },
      { label: 'Contact', value: 'PR Desk', note: 'info@bullionstar.in.net' },
    ],
    newsItems: [
      {
        outlet: 'BullionStar Research Desk',
        date: '2026',
        headline: 'Central Bank Gold Accumulation Reaches Multi-Decade Highs Across Asia',
        summary: 'Analysis of sovereign reserve diversification trends and why institutional demand continues shifting toward physically allocated Asian vaults.',
      },
      {
        outlet: 'Asia Wealth Review',
        date: '2025',
        headline: 'Inside Singapore’s GST-Free Non-Bank Bullion Vault Ecosystem',
        summary: 'Feature profile exploring how 45 New Bridge Road integrates public bullion retail, live ultrasonic verification, and private family-office safekeeping.',
      },
      {
        outlet: 'Precious Metals Daily',
        date: '2025',
        headline: 'BullionStar Launches Enhanced OTP-Gated Physical Release & Audit Portal',
        summary: 'New client portal controls pair dual-factor email verification with instant custody status notifications across all wire, crypto, and armored delivery rails.',
      },
      {
        outlet: 'Global Custody Journal',
        date: '2024',
        headline: 'Comparing Physical Allocated Bullion Versus Synthetic Gold ETFs',
        summary: 'A technical breakdown of bailment ownership rights, bar serial tracking, and third-party specie insurance underwriting standards.',
      },
    ],
    sections: [
      {
        heading: 'Press & Broadcast Inquiries',
        paragraphs: [
          'Journalists, podcast hosts, and institutional analysts seeking spot market commentary, historical bullion charts, or vault photography may reach our communications desk at info@bullionstar.in.net.',
        ],
      },
    ],
    primaryCta: { labelKey: 'viewChartsBtn', action: 'charts' },
    secondaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
  },

  'media-kit': {
    slug: 'media-kit',
    category: 'getToKnow',
    subtitle: 'Official Brand Assets, Logo Downloads & Company Fact Sheet',
    summary:
      'Authorized BullionStar visual identity files, color specifications, editorial boilerplate, and press contact information for journalists and partners.',
    highlights: [
      { label: 'Brand Accent', value: '#D1871B', note: 'Warm Amber-Gold' },
      { label: 'Wordmark Dark', value: '#1F2937', note: 'Deep Charcoal Ink' },
      { label: 'Official Domain', value: 'bullionstar.in.net', note: 'Verified portal' },
      { label: 'Press Email', value: 'info@bullionstar.in.net', note: 'Assets & approvals' },
    ],
    hasMediaKit: true,
    sections: [
      {
        heading: 'Logo Usage Guidelines',
        bullets: [
          'Maintain clear space around the geometric "B" star emblem equal to at least the height of the capital letter "B".',
          'Use the dark charcoal wordmark version on pure white (#FFFFFF) or soft light-gray (#F3F3F3) backgrounds.',
          'Use the crisp white wordmark version exclusively on dark charcoal or studio photography backdrops.',
          'Do not distort, skew, recolor the warm amber-gold (#D1871B) emblem, or apply drop shadows.',
        ],
      },
      {
        heading: 'Official Company Boilerplate',
        paragraphs: [
          'BullionStar is an independent bullion dealer and non-bank precious metals depository headquartered at 45 New Bridge Road, Singapore. Serving clients across more than 100 countries, BullionStar offers tax-free investment gold, silver, platinum, and GIA-certified diamonds with 100% segregated vault custody, independent semi-annual audits, and insured global delivery.',
        ],
      },
    ],
    primaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
    secondaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
  },

  'board-of-directors': {
    slug: 'board-of-directors',
    category: 'getToKnow',
    subtitle: 'Executive Leadership, Governance & Custody Oversight',
    summary:
      'Our board brings together decades of institutional bullion clearing, risk underwriting, regulatory law, and high-security depository governance.',
    highlights: [
      { label: 'Board Members', value: '4', note: 'Executive & independent' },
      { label: 'Audit Committee', value: 'Independent', note: 'External oversight' },
      { label: 'Debt Leverage', value: 'Zero', note: 'Conservative balance sheet' },
      { label: 'Jurisdiction', value: 'Singapore', note: 'PSPM Act regulated' },
    ],
    profiles: [
      {
        name: 'Torgny Persson',
        role: 'Executive Chairman & Founder',
        location: 'Singapore',
        credentials: 'Monetary Economics · Precious Metals Market Architecture',
        bio: 'Sets long-term corporate strategy, international vault expansion, and BullionStar’s commitment to zero-rehypothecation client property rights.',
      },
      {
        name: 'Claire Worthington',
        role: 'Non-Executive Director — Audit & Risk',
        location: 'London / Singapore',
        credentials: 'FCA · Former Specie Insurance Underwriter',
        bio: 'Chairs the Audit & Insurance Committee, reviewing semi-annual physical reconciliation reports and Lloyd’s all-risks policy limits.',
      },
      {
        name: 'Kenji Takahashi',
        role: 'Independent Director — Banking & Treasury',
        location: 'Tokyo / Singapore',
        credentials: '25 yrs Global FX & Multi-Currency Clearing',
        bio: 'Oversees multi-currency client cash segregation, tier-1 banking counterparties, and institutional liquidity lines.',
      },
      {
        name: 'Nadia Al-Mansoor',
        role: 'Director of Legal & Regulatory Governance',
        location: 'Singapore',
        credentials: 'LL.M. Financial Regulation · Cross-Border Trust Law',
        bio: 'Guides client bailment agreements, GDPR/PDPA data protection compliance, and international precious metals tax reporting standards.',
      },
    ],
    sections: [
      {
        heading: 'Fiduciary Discipline',
        paragraphs: [
          'The Board meets quarterly to review independent physical audit findings, cyber-security penetration tests, client cash segregation balances, and insurance coverage limits relative to total assets under custody.',
        ],
      },
    ],
    primaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
    secondaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
  },

  'investor-relations': {
    slug: 'investor-relations',
    category: 'getToKnow',
    subtitle: 'Corporate Governance, Reserve Transparency & Institutional Partnerships',
    summary:
      'Transparent reporting on BullionStar’s debt-free operating structure, segregated custody controls, and institutional partnership opportunities.',
    highlights: [
      { label: 'Corporate Debt', value: '0%', note: 'Self-funded operations' },
      { label: 'Client Assets', value: 'Off-Balance Sheet', note: '100% bailment protected' },
      { label: 'External Audits', value: 'Annual', note: 'Financial & physical vault' },
      { label: 'Direct IR Desk', value: 'Singapore', note: 'info@bullionstar.in.net' },
    ],
    table: {
      title: 'Governance & Transparency Summary',
      headers: ['Governance Pillar', 'Independent Oversight', 'Reporting Cadence', 'Verification Standard'],
      rows: [
        ['Physical Bullion Custody', 'Bureau Veritas Singapore', 'Semi-Annual', '100% serial-level reconciliation'],
        ['Client Cash Segregation', 'External Chartered Accountants', 'Quarterly', 'Ring-fenced client trust accounts'],
        ['Specie Insurance Coverage', 'Lloyd’s of London Syndicate', 'Continuous / Annual Renewal', 'Full replacement market value'],
        ['AML / Regulatory Compliance', 'MAS PSPM Framework', 'Ongoing Monitoring', 'KYC, PEP & transaction screening'],
      ],
    },
    sections: [
      {
        heading: 'Institutional & Strategic Partnerships',
        paragraphs: [
          'Qualified institutional investors, family office syndicates, and sovereign logistics partners interested in co-location, liquidity provision, or corporate briefings may contact our executive office directly at info@bullionstar.in.net.',
        ],
      },
    ],
    primaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
    secondaryCta: { labelKey: 'openAccountBtn', action: 'vaults' },
  },

  careers: {
    slug: 'careers',
    category: 'getToKnow',
    subtitle: 'Build the Future of Physical Precious Metals & Custody',
    summary:
      'We hire detail-obsessed operators, security professionals, client advisors, and software engineers who care deeply about trust, accuracy, and financial sovereignty.',
    highlights: [
      { label: 'Open Roles', value: '4', note: 'Full-time positions' },
      { label: 'Primary Hub', value: 'Singapore', note: 'Hybrid & on-site options' },
      { label: 'Culture', value: 'High Trust', note: 'Flat, merit-driven teams' },
      { label: 'Benefits', value: 'Full Suite', note: 'Health & bullion bonus plan' },
    ],
    openRoles: [
      {
        title: 'Vault Security & Operations Specialist',
        department: 'Depository Operations',
        location: 'Singapore (45 New Bridge Rd)',
        type: 'Full-Time · On-Site',
        summary: 'Manage dual-custody intake, ultrasonic bar verification, armored courier dispatches, and daily vault inventory logs.',
      },
      {
        title: 'Senior Private Client Advisor (Multilingual)',
        department: 'Client Relations',
        location: 'Singapore / Remote EMEA',
        type: 'Full-Time',
        summary: 'Guide HNW clients and family offices through account onboarding, precious metals allocation, and physical release scheduling.',
      },
      {
        title: 'Precious Metals Logistics Coordinator',
        department: 'Global Supply Chain',
        location: 'Singapore / US Desk',
        type: 'Full-Time',
        summary: 'Coordinate insured international air-freight shipments with Brink’s, Malca-Amit, and customs brokers for sovereign bullion.',
      },
      {
        title: 'Full-Stack Financial Systems Engineer',
        department: 'Engineering & Security',
        location: 'Singapore / Hybrid',
        type: 'Full-Time',
        summary: 'Build reliable pricing engines, OTP authentication workflows, and client portal reporting tools powering global bullion trades.',
      },
    ],
    sections: [
      {
        heading: 'How to Apply',
        paragraphs: [
          'Send your CV and a concise note explaining which role matches your background to info@bullionstar.in.net with the role title in the subject line. Our hiring managers respond directly to qualified candidates.',
        ],
      },
    ],
    primaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
    secondaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
  },

  'privacy-policy': {
    slug: 'privacy-policy',
    category: 'getToKnow',
    subtitle: 'Client Data Protection, Encryption & Confidentiality Standards',
    summary:
      'Your identity, vault balances, bar serial numbers, and transaction history are treated with institutional banking-grade confidentiality under Singapore PDPA and GDPR principles.',
    highlights: [
      { label: 'Data Selling', value: 'Never', note: 'Zero third-party monetization' },
      { label: 'Transport & Storage', value: 'TLS / AES-256', note: 'Encrypted records' },
      { label: 'Compliance', value: 'PDPA & GDPR', note: 'Global privacy standard' },
      { label: 'Auth Security', value: '6-Digit OTP', note: 'Mandatory every login & tx' },
    ],
    sections: [
      {
        heading: '1. Information We Collect',
        bullets: [
          'Account & Identity Verification: Full name, email address, phone number, residential country, and legally required KYC documents for AML compliance.',
          'Custody & Transaction Ledger: Allocated bullion serial lists, deposit/withdrawal settlement instructions, and signed intake receipts.',
          'Security & Session Metadata: Login timestamp, browser/OS label, and approximate IP-based region used exclusively to safeguard your account via login OTP notifications.',
        ],
      },
      {
        heading: '2. Zero Third-Party Data Sharing',
        paragraphs: [
          'BullionStar never sells, rents, or trades client contact details or portfolio holdings to marketing brokers, data aggregators, or advertisers. Data is shared strictly on a need-to-know basis with regulated armored couriers, external auditors conducting anonymized reconciliation, or when legally compelled by competent Singapore courts.',
        ],
      },
      {
        heading: '3. Client Rights & Data Inquiries',
        paragraphs: [
          'You may request access to, correction of, or statutory deletion review of your personal data at any time by emailing our Data Protection Officer at info@bullionstar.in.net. Financial ledger records are retained strictly as mandated by anti-money-laundering statutes.',
        ],
      },
    ],
    primaryCta: { labelKey: 'launchPortalBtn', action: 'account' },
    secondaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
  },

  affiliate: {
    slug: 'affiliate',
    category: 'collaborate',
    subtitle: 'Partner With a Global Leader in Physical Precious Metals',
    summary:
      'Earn recurring institutional referral commissions by introducing financial publishers, wealth educators, crypto communities, and private investors to BullionStar.',
    highlights: [
      { label: 'Commission Range', value: 'Up to 25%', note: 'Share of net spread revenue' },
      { label: 'Cookie Window', value: '90 Days', note: 'Cross-session attribution' },
      { label: 'Payout Options', value: 'Cash or Gold', note: 'USD wire, BTC, or bullion' },
      { label: 'Reporting', value: 'Monthly', note: 'Transparent settlement statements' },
    ],
    table: {
      title: 'Affiliate Partner Commission Tiers',
      headers: ['Partner Tier', 'Monthly Referred Volume (USD)', 'Spread Revenue Share', 'Settlement Schedule'],
      rows: [
        ['Bronze Partner', 'Under $100,000', '10% Net Spread', 'Monthly (Net-15)'],
        ['Silver Partner', '$100,000 – $500,000', '15% Net Spread', 'Monthly (Net-15)'],
        ['Gold Partner', '$500,000 – $2,000,000', '20% Net Spread', 'Bi-Weekly'],
        ['Institutional Introducer', '$2,000,000+', '25% + Custom Terms', 'Dedicated Desk Settlement'],
      ],
    },
    hasAffiliateForm: true,
    sections: [
      {
        heading: 'Ideal Partners',
        bullets: [
          'Independent financial newsletters, macro analysts, and precious metals podcasts.',
          'Family office consultants, tax advisors, and international relocation firms.',
          'Cryptocurrency educators helping holders diversify digital gains into physical gold and silver.',
        ],
      },
    ],
    primaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
    secondaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
  },

  'buy-gold-silver': {
    slug: 'buy-gold-silver',
    category: 'products',
    subtitle: 'LBMA-Approved Gold & Silver Bars, Sovereign Coins & Live Spot Pricing',
    summary:
      'Acquire authentic 999.9 fine gold bars, 999.0 silver bullion, and government-minted coins directly from our audited Singapore and international inventory.',
    highlights: [
      { label: 'Gold Purity', value: '999.9', note: 'LBMA Good Delivery refiners' },
      { label: 'Silver Purity', value: '999.0+', note: 'Cast bars & sovereign coins' },
      { label: 'Price Lock', value: 'Live Spot', note: 'Transparent spread pricing' },
      { label: 'Singapore Tax', value: '0% GST', note: 'Investment Precious Metals' },
    ],
    sections: [
      {
        heading: 'Direct Mint & Refiner Sourcing',
        paragraphs: [
          'Every product in the BullionStar catalog is sourced exclusively from accredited refineries and sovereign mints including PAMP Suisse, Valcambi, Argor-Heraeus, Perth Mint, Royal Canadian Mint, and the United States Mint. Every bar arrives assay-verified and ready for immediate vault allocation or insured delivery.',
        ],
      },
      {
        heading: 'How Ordering Works',
        steps: [
          { title: 'Select Bars or Coins', detail: 'Browse our live catalog priced in SGD, USD, EUR, GBP, CHF, or AUD.' },
          { title: 'Choose Fulfillment', detail: 'Opt for segregated Singapore vault storage, showroom pickup, or insured global delivery.' },
          { title: 'Settle & Verify with OTP', detail: 'Pay via bank wire, available vault cash, or Bitcoin/stablecoins and confirm with your 6-digit email OTP.' },
        ],
      },
    ],
    primaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
    secondaryCta: { labelKey: 'viewChartsBtn', action: 'charts' },
  },

  'cash-bullion-account': {
    slug: 'cash-bullion-account',
    category: 'products',
    subtitle: 'Unified Multi-Currency Liquidity Alongside Allocated Physical Metals',
    summary:
      'Hold segregated USD, SGD, EUR, GBP, CHF, or AUD cash balances right beside your gold, silver, and GIA diamonds for instant spot-linked trade execution.',
    highlights: [
      { label: 'Supported Currencies', value: '6', note: 'USD, SGD, EUR, AUD, GBP, CHF' },
      { label: 'Spot Execution', value: '24/7', note: 'Instant order submission' },
      { label: 'Account Security', value: 'Dual-Factor', note: 'Password + 6-Digit Email OTP' },
      { label: 'Email Alerts', value: 'Real-Time', note: 'Pending & completed notices' },
    ],
    sections: [
      {
        heading: 'One Portal for Complete Portfolio Control',
        paragraphs: [
          'Your Cash & Bullion Account unites cash management, live portfolio valuation, high-resolution vault photography, and downloadable safekeeping certificates inside a single authenticated dashboard. Every transaction updates live against spot metal prices so your net portfolio value is always accurate.',
        ],
      },
      {
        heading: 'Security Controls Built In',
        bullets: [
          'Dedicated 6-digit email OTP verification required at every sign-in and before every deposit, trade, withdrawal, or physical metal release.',
          'Ability to cancel any Pending transaction request directly from your history table prior to settlement.',
          'Real-time status email confirmations dispatched automatically when requests are submitted or approved.',
        ],
      },
    ],
    primaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
    secondaryCta: { labelKey: 'launchPortalBtn', action: 'account' },
  },

  'vault-storage': {
    slug: 'vault-storage',
    category: 'products',
    subtitle: 'Segregated High-Security Depository With All-Risks Insurance',
    summary:
      'Store your gold, silver, platinum, and GIA-certified diamonds inside purpose-built, non-bank vaults featuring biometric control, photographic verification, and full physical release rights.',
    highlights: [
      { label: 'Custody Model', value: 'Segregated', note: '100% allocated to you' },
      { label: 'Insurance', value: '100% Value', note: 'All-risks specie policy' },
      { label: 'Proof of Holding', value: 'Photo Audit', note: 'Serial-matched imagery' },
      { label: 'Release Access', value: 'On Demand', note: 'Pickup or armored delivery' },
    ],
    sections: [
      {
        heading: 'Multi-Layered Physical Protection',
        bullets: [
          'Dual-Custody Vault Doors: Opening requires simultaneous cryptographic and biometric authentication from two independent senior custodians.',
          '24/7 Seismic & Infrared Monitoring: Continuous telemetry linked directly to armed rapid-response teams.',
          'Digital Verification: Every bar and GIA stone stored under your Vault ID is documented with serial records, PDF assay certificates, and zoomable photography accessible in your Client Portal.',
        ],
      },
      {
        heading: 'Unrestricted Physical Withdrawal & Armored Release',
        paragraphs: [
          'Whenever you decide to take delivery, submit a Vault Metal Release Request directly inside your Client Portal. Select Insured Armored Delivery (Brink’s / Malca-Amit) or in-person showroom collection at 45 New Bridge Road, confirm via 6-digit OTP, and receive real-time custody tracking.',
        ],
      },
    ],
    primaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
    secondaryCta: { labelKey: 'launchPortalBtn', action: 'account' },
  },

  'sell-gold-silver': {
    slug: 'sell-gold-silver',
    category: 'products',
    subtitle: 'Transparent Bullion Buyback & Fast Global Settlement Rails',
    summary:
      'Liquidate vaulted metals or walk-in physical bars and coins at highly competitive bid prices with payouts via international bank wire, local transfer, or cryptocurrency.',
    highlights: [
      { label: 'Buyback Spread', value: 'Tight', note: 'Live spot-linked bid quotes' },
      { label: 'Settlement Rails', value: 'Wire / Crypto', note: 'Global payout options' },
      { label: 'Assay Testing', value: 'Non-Destructive', note: 'Ultrasonic XRF verification' },
      { label: 'Instant Credit', value: 'Cash Account', note: 'Optional reinvestment balance' },
    ],
    sections: [
      {
        heading: 'Three-Step Liquidation Process',
        steps: [
          { title: 'Lock Your Sell Quote', detail: 'Choose items from your vault holdings or bring physical bullion to our Singapore counter for live bid valuation.' },
          { title: 'Verify Payout Destination', detail: 'Select bank wire (SWIFT/SEPA/ACH), local Singapore FAST, or crypto wallet settlement and confirm via 6-digit OTP.' },
          { title: 'Receive Prompt Payout', detail: 'Proceeds are credited directly to your Cash Account immediately or wired to your designated external account upon clearance.' },
        ],
      },
    ],
    primaryCta: { labelKey: 'launchPortalBtn', action: 'account' },
    secondaryCta: { labelKey: 'viewChartsBtn', action: 'charts' },
  },

  'us-shipping': {
    slug: 'us-shipping',
    category: 'products',
    subtitle: 'Fully Insured Delivery, Discreet Packaging & Signature Verification',
    summary:
      'Door-to-door physical bullion deliveries across all 50 US states shipped exclusively via insured armored carriers and vetted priority couriers with adult signature confirmation.',
    highlights: [
      { label: 'Insurance', value: '100%', note: 'Door-to-door transit coverage' },
      { label: 'Packaging', value: 'Discreet', note: 'Unmarked tamper-evident boxes' },
      { label: 'Signature', value: 'Mandatory', note: 'Adult recipient ID verified' },
      { label: 'Typical Transit', value: '3–7 Days', note: 'After payment clearance' },
    ],
    table: {
      title: 'US Insured Shipping Service Tiers',
      headers: ['Order Value (USD)', 'Carrier Class', 'Transit Timeline', 'Insurance & Tracking'],
      rows: [
        ['Under $5,000', 'Insured Priority Courier', '3–5 Business Days', 'Full replacement coverage + tracking'],
        ['$5,000 – $50,000', 'Express Insured Registered', '3–5 Business Days', 'Tamper-seal + adult signature required'],
        ['$50,000 – $250,000', 'Brink’s / Malca-Amit Armored', '4–7 Business Days', 'Dedicated chain-of-custody manifest'],
        ['Over $250,000', 'Custom Private Charter / Vault Transfer', 'Scheduled Window', 'Bespoke armored delivery & white-glove'],
      ],
    },
    sections: [
      {
        heading: 'Zero Risk During Transit',
        paragraphs: [
          'Every shipment remains fully insured under BullionStar’s transit policy until physically signed for by you or your authorized representative. If a parcel shows tampering, decline acceptance and notify our Custody Desk immediately at info@bullionstar.in.net.',
        ],
      },
    ],
    primaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
    secondaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
  },

  'precious-metals-ira': {
    slug: 'precious-metals-ira',
    category: 'products',
    subtitle: 'Self-Directed Retirement Accounts Backed by IRS-Approved Physical Bullion',
    summary:
      'Diversify US retirement portfolios (Traditional, Roth, or SEP IRA) with physically segregated gold, silver, platinum, and palladium bars and coins meeting strict IRS fineness mandates.',
    highlights: [
      { label: 'Gold Fineness', value: '99.5%+', note: 'Exception: US Gold Eagle' },
      { label: 'Silver Fineness', value: '99.9%+', note: 'LBMA / COMEX refiners' },
      { label: 'Platinum Fineness', value: '99.95%+', note: 'IRS-approved bars & coins' },
      { label: 'Storage', value: 'Segregated', note: 'Approved depository custody' },
    ],
    table: {
      title: 'IRS Precious Metals IRA Eligibility Standards',
      headers: ['Metal', 'Minimum Fineness', 'Eligible Examples', 'Custody Requirement'],
      rows: [
        ['Gold', '.995 (99.5%)', 'Gold Eagles*, Maple Leafs, PAMP/Valcambi Bars', 'Approved third-party depository'],
        ['Silver', '.999 (99.9%)', 'Silver Eagles, Maple Leafs, 100 oz Cast Bars', 'Approved third-party depository'],
        ['Platinum', '.9995 (99.95%)', 'Platinum Eagles, Maple Leafs, Credit Suisse Bars', 'Approved third-party depository'],
        ['Palladium', '.9995 (99.95%)', 'Palladium Maple Leafs, Approved Bullion Bars', 'Approved third-party depository'],
      ],
      footnote: '*American Gold Eagles are expressly permitted by IRS statute despite 91.67% (22-karat) alloy composition.',
    },
    sections: [
      {
        heading: 'How to Fund a Precious Metals IRA',
        steps: [
          { title: 'Open a Self-Directed IRA', detail: 'Partner with a qualified IRS-approved non-bank custodian supporting physical metals.' },
          { title: 'Rollover or Transfer Funds', detail: 'Execute a tax-free trustee-to-trustee rollover from an existing 401(k), Traditional, or Roth IRA.' },
          { title: 'Select Eligible Bullion', detail: 'Our advisory desk coordinates invoice lock, refinery allocation, and insured depository settlement directly with your custodian.' },
        ],
      },
    ],
    primaryCta: { labelKey: 'contactDeskBtn', action: 'contact' },
    secondaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
  },

  autoinvest: {
    slug: 'autoinvest',
    category: 'products',
    subtitle: 'Automated Dollar-Cost Averaging Into Physical Gold & Silver',
    summary:
      'Build lasting physical bullion wealth effortlessly through recurring monthly purchases that smooth out short-term price volatility and convert automatically into allocated grams.',
    highlights: [
      { label: 'Frequency', value: 'Monthly / Bi-Weekly', note: 'Flexible schedule' },
      { label: 'Minimum Plan', value: '$100', note: 'Fractional gram allocation' },
      { label: 'Lock-In Term', value: 'None', note: 'Pause or adjust anytime' },
      { label: 'Backing', value: '100% Physical', note: 'Zero paper derivatives' },
    ],
    sections: [
      {
        heading: 'Why Dollar-Cost Averaging Works for Bullion',
        paragraphs: [
          'Timing short-term dips in gold and silver markets is difficult even for institutional desks. AutoInvest automatically acquires more grams when spot prices soften and fewer grams when prices rally—steadily lowering your average acquisition cost over time.',
        ],
      },
      {
        heading: 'How AutoInvest Executes',
        steps: [
          { title: 'Set Your Allocation Split', detail: 'Choose any mix of physical gold and silver grams (e.g. 70% Gold / 30% Silver).' },
          { title: 'Fund Your Cash Balance', detail: 'Keep recurring liquidity via wire transfer or standing deposit into your BullionStar account.' },
          { title: 'Accumulate & Convert', detail: 'Every cycle allocates physical grams to your account; convert into sealed bars or request armored delivery whenever ready.' },
        ],
      },
    ],
    primaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
    secondaryCta: { labelKey: 'viewChartsBtn', action: 'charts' },
  },

  'bullion-savings-program': {
    slug: 'bullion-savings-program',
    category: 'products',
    subtitle: 'Fractional Physical Gram Accumulation Convertible to Sealed Bars',
    summary:
      'The Bullion Savings Program (BSP) lets investors buy and sell exact grams of physical gold and silver at low institutional spreads, backed 100% by vaulted LBMA bars.',
    highlights: [
      { label: 'Gold Bar Target', value: '100g / 1 kg', note: 'Convert anytime' },
      { label: 'Silver Bar Target', value: '15 kg', note: 'Low-premium conversion' },
      { label: 'Physical Backing', value: '100%', note: 'Audited pool bars' },
      { label: 'Spread Savings', value: 'Lower Cost', note: 'Than small minted bars' },
    ],
    table: {
      title: 'Physical Bar Conversion Guide',
      headers: ['BSP Asset', 'Minimum Unit', 'Conversion Bar Option', 'Custody Verification'],
      rows: [
        ['BSP Gold', '0.01 gram', '100g Minted Bar or 1 kg LBMA Cast Bar', 'Serial number assigned on conversion'],
        ['BSP Silver', '0.01 gram', '100 oz Cast Bar or 15 kg LBMA Bar', 'Serial number assigned on conversion'],
      ],
    },
    sections: [
      {
        heading: 'Bridging Micro-Savings & Institutional Bar Ownership',
        paragraphs: [
          'Traditional small gold bars (1g to 10g) carry high minting premiums per ounce. With our Bullion Savings Program, you accumulate fractional grams at bulk kilobar economics—then seamlessly convert into physical serial-numbered bars for segregated storage or physical delivery once your target weight is reached.',
        ],
      },
    ],
    primaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
    secondaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
  },

  'buy-gold-bitcoin': {
    slug: 'buy-gold-bitcoin',
    category: 'products',
    subtitle: 'Convert Digital Assets Into Physical Gold, Silver & GIA Diamonds',
    summary:
      'Diversify cryptocurrency gains into tangible, GST-free physical precious metals stored in Singapore—with instant spot-to-BTC rate locks and full custody documentation.',
    highlights: [
      { label: 'Accepted Assets', value: 'BTC / USDT / USDC', note: 'On-chain settlement' },
      { label: 'Rate Lock', value: '15 Min', note: 'Guaranteed quote window' },
      { label: 'Tax Jurisdiction', value: '0% GST', note: 'Singapore IPM eligible' },
      { label: 'Security', value: '6-Digit OTP', note: 'Verified checkout flow' },
    ],
    sections: [
      {
        heading: 'Step-by-Step Guide to Buying Gold with Bitcoin',
        steps: [
          { title: 'Add Bullion or Diamonds to Cart', detail: 'Select LBMA bars, sovereign coins, or GIA-certified diamonds and choose Vault Storage or Insured Delivery.' },
          { title: 'Choose Crypto Settlement Rail', detail: 'Select Bitcoin (BTC), Tether (USDT), or USD Coin (USDC) at checkout to lock your USD/bullion exchange rate.' },
          { title: 'Complete On-Chain Transfer & OTP', detail: 'Send the exact quoted amount to our treasury wallet address, enter your wallet reference, and authorize with your 6-digit email OTP.' },
          { title: 'Receive Instant Allocation Confirmation', detail: 'Once confirmed on-chain, your physical bullion is allocated to your Vault ID with an automated confirmation email and certificate.' },
        ],
      },
      {
        heading: 'Why Crypto Holders Choose Physical Bullion',
        paragraphs: [
          'Locking a portion of digital asset appreciation into zero-counterparty physical gold and silver preserves long-term purchasing power across market cycles without re-entering traditional fractional banking rails.',
        ],
      },
    ],
    primaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
    secondaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
  },

  'us-sales-tax': {
    slug: 'us-sales-tax',
    category: 'products',
    subtitle: 'State-by-State Guide to US Precious Metals Sales Tax Exemptions',
    summary:
      'Over 40 US states offer full or threshold-based sales tax exemptions on investment-grade gold, silver, platinum, and palladium bullion. Search any state below.',
    highlights: [
      { label: 'Tax-Exempt States', value: '42+', note: 'Full or conditional' },
      { label: 'Common Threshold', value: '$1,000–$2,000', note: 'In select states' },
      { label: 'Singapore Alt.', value: '0% GST', note: 'Any order size' },
      { label: 'Updated', value: '2026', note: 'Reference guide only' },
    ],
    table: {
      title: 'US Precious Metals Sales Tax Exemption Overview',
      headers: ['State', 'Exemption Status', 'Order Threshold / Rule Summary'],
      searchable: true,
      rows: [
        ['Alabama', 'Exempt', 'Full exemption on investment bullion & legal tender coins'],
        ['Alaska', 'No State Sales Tax', 'No statewide sales tax (local rules may vary)'],
        ['Arizona', 'Exempt', 'Full exemption on precious metals bullion & coins'],
        ['Arkansas', 'Exempt', 'Full exemption on bullion bars and coins'],
        ['California', 'Conditional', 'Exempt on orders of $2,000+ in a single transaction'],
        ['Colorado', 'Exempt', 'Full exemption on bullion & coins'],
        ['Connecticut', 'Conditional', 'Exempt on orders of $1,000+'],
        ['Delaware', 'No State Sales Tax', 'No state or local sales tax'],
        ['Florida', 'Conditional', 'Exempt on US legal tender or orders over $500'],
        ['Georgia', 'Exempt', 'Full exemption on investment bullion & coins'],
        ['Hawaii', 'Taxable', 'General excise tax applies to most bullion sales'],
        ['Idaho', 'Exempt', 'Full exemption on bullion bars and coins'],
        ['Illinois', 'Exempt', 'Full exemption on legal tender & bullion'],
        ['Indiana', 'Exempt', 'Full exemption on bullion meeting purity rules'],
        ['Iowa', 'Exempt', 'Full exemption on bullion and currency'],
        ['Kansas', 'Exempt', 'Full exemption on bullion bars and coins'],
        ['Kentucky', 'Exempt', 'Exempt under current bullion legislation'],
        ['Louisiana', 'Exempt', 'Exempt on bullion & numismatic currency'],
        ['Maine', 'Taxable', 'Sales tax applies to most precious metals'],
        ['Maryland', 'Conditional', 'Exempt on orders over $1,000'],
        ['Massachusetts', 'Conditional', 'Exempt on orders of $1,000+'],
        ['Michigan', 'Exempt', 'Exempt on qualifying investment bullion'],
        ['Minnesota', 'Exempt', 'Exempt on investment bullion bars & coins'],
        ['Mississippi', 'Exempt', 'Full exemption on bullion bars & coins'],
        ['Missouri', 'Exempt', 'Full exemption on bullion and legal tender'],
        ['Montana', 'No State Sales Tax', 'No statewide sales tax'],
        ['Nebraska', 'Exempt', 'Full exemption on currency and bullion'],
        ['Nevada', 'Exempt', 'Exempt on investment bullion & legal tender'],
        ['New Hampshire', 'No State Sales Tax', 'No statewide sales tax'],
        ['New Jersey', 'Taxable / Conditional', 'Review current state thresholds prior to shipping'],
        ['New Mexico', 'Taxable', 'Gross receipts tax applies in most jurisdictions'],
        ['New York', 'Conditional', 'Exempt on orders over $1,000'],
        ['North Carolina', 'Exempt', 'Exempt on currency and investment bullion'],
        ['North Dakota', 'Exempt', 'Exempt on investment gold/silver coins & bars'],
        ['Ohio', 'Exempt', 'Full exemption on investment bullion'],
        ['Oklahoma', 'Exempt', 'Full exemption on bullion and coins'],
        ['Oregon', 'No State Sales Tax', 'No statewide sales tax'],
        ['Pennsylvania', 'Exempt', 'Exempt on bullion & investment coins'],
        ['Rhode Island', 'Exempt', 'Exempt on investment bullion bars & coins'],
        ['South Carolina', 'Exempt', 'Exempt on precious metals bullion'],
        ['South Dakota', 'Exempt', 'Exempt on bullion and coins'],
        ['Tennessee', 'Exempt', 'Full exemption on investment bullion'],
        ['Texas', 'Exempt', 'Full exemption on gold, silver & platinum bullion'],
        ['Utah', 'Exempt', 'Full exemption on legal tender & bullion'],
        ['Vermont', 'Taxable', 'Sales tax applies to most retail bullion'],
        ['Virginia', 'Exempt', 'Full exemption on bullion (no minimum threshold)'],
        ['Washington', 'Exempt', 'Exempt on investment precious metals'],
        ['West Virginia', 'Exempt', 'Exempt on investment bullion & coins'],
        ['Wisconsin', 'Exempt', 'Exempt on qualifying bullion & legal tender'],
        ['Wyoming', 'Exempt', 'Full exemption on precious metals bullion'],
      ],
      footnote: 'Informational summary only and not formal tax advice. State statutes change periodically; consult your licensed tax advisor for exact order compliance.',
    },
    sections: [
      {
        heading: 'Alternative: Store Tax-Free in Singapore',
        paragraphs: [
          'Investors seeking zero sales tax regardless of order size or home state rules may opt for allocated custody at BullionStar’s Singapore vault, where Investment Precious Metals qualify for 0% GST.',
        ],
      },
    ],
    primaryCta: { labelKey: 'exploreCatalogBtn', action: 'catalog' },
    secondaryCta: { labelKey: 'openAccountBtn', action: 'open-account' },
  },
};
