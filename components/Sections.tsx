import Link from 'next/link'
import styles from './Sections.module.css'

/* ============================================================
   STATS BAND
   ============================================================ */
const stats = [
  { value: '15+', label: 'Years of Expertise' },
  { value: '2,00,000+', label: 'Active Investors' },
  { value: '100+', label: 'Branch Locations' },
  { value: '650+', label: 'Finance Professionals' },
]

export function StatsBand() {
  return (
    <section className={styles.statsBand} aria-label="Goodwill Wealth Management key statistics">
      <div className={styles.container}>
        <dl className={styles.statsGrid}>
          {stats.map((s) => (
            <div key={s.label} className={styles.statBlk}>
              <dt className={styles.statBig}>{s.value}</dt>
              <dd className={styles.statLbl}>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ============================================================
   SERVICES SECTION
   ============================================================ */
const services = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
        <polyline points="16 7 22 7 22 13"/>
      </svg>
    ),
    title: 'Equity Trading',
    desc: 'Trade across NSE and BSE with real-time data, smart order types, and the lowest brokerage at ₹15/order.',
    href: '/equity',
    cta: 'Explore Equity',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M8 12h8M12 8v8"/>
      </svg>
    ),
    title: 'Futures & Options',
    desc: 'Advanced F&O terminal with InstaOptions strategy builder, option chain analysis, and live P&L tracking.',
    href: '/derivatives',
    cta: 'Trade F&O',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
    title: 'Mutual Funds',
    desc: 'Invest in direct mutual funds with SIP from ₹500. Expert recommendations aligned to your risk profile.',
    href: '/mutual-funds',
    cta: 'Start SIP',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'Commodity Trading',
    desc: 'Trade Gold, Silver, Crude Oil and Agri commodities on MCX with expert research calls and live data.',
    href: '/commodity',
    cta: 'Trade Commodity',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="3"/>
        <path d="M2 12h3M19 12h3M12 2v3M12 19v3"/>
      </svg>
    ),
    title: 'Currency Derivatives',
    desc: 'Trade USD/INR, EUR/INR, GBP/INR and JPY/INR. Hedge currency risk with precision instruments.',
    href: '/currency',
    cta: 'Trade Currency',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Insurance Services',
    desc: 'Life, health and general insurance from leading providers — protecting your financial future comprehensively.',
    href: 'https://www.gwcindiainsurance.com',
    cta: 'View Insurance',
  },
]

export function ServicesSection() {
  return (
    <section className={styles.section} aria-labelledby="services-heading">
      <div className={styles.container}>
        <span className={styles.tag} aria-hidden="true">What we offer</span>
        <h2 id="services-heading" className={styles.h2}>
          Everything you need to invest &amp; trade smarter
        </h2>
        <p className={styles.sub}>
          From equity trading to mutual funds, F&amp;O, commodity and currency — one account, every market.
        </p>

        <ul className={styles.cards3} role="list">
          {services.map((s) => (
            <li key={s.title} className={styles.card}>
              <div className={styles.cardIcon}>{s.icon}</div>
              <h3 className={styles.cardH3}>{s.title}</h3>
              <p className={styles.cardP}>{s.desc}</p>
              <Link href={s.href} className={styles.cardLink} aria-label={`${s.cta} — ${s.title}`}>
                {s.cta} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ============================================================
   PLATFORMS SECTION
   ============================================================ */
const platforms = [
  {
    dark: true,
    title: 'GIGA PRO — Mobile App',
    desc: 'The next-gen trading app powered by TradingView. Live market data, advanced charts, analytical tools and one-tap order execution. For both GUEST and AUTHORIZED users.',
    tags: ['TradingView Charts', 'Real-time P&L', 'Option Chain', 'SIP & MF', 'Guest Login'],
    links: [
      { label: 'Download for Android', href: 'https://play.google.com/store/apps/details?id=com.codifi.goodwill' },
      { label: 'Download for iOS', href: 'https://apps.apple.com/in/app/giga-pro/id6472715838' },
    ],
  },
  {
    dark: false,
    title: 'GIGA WEB — Web Terminal',
    desc: 'Full-featured browser-based trading. Multi-market access, watchlists, order management and portfolio tracking — zero installation required.',
    tags: ['Multi-Segment', 'Watchlists', 'Back Office'],
    links: [{ label: 'Launch Web Terminal', href: 'https://giga.gwcindia.in/#/' }],
  },
  {
    dark: false,
    title: 'Echo Spike — Charting Tool',
    desc: 'Advanced charting with 50+ technical indicators, drawing tools and pattern recognition for serious traders.',
    tags: ['50+ Indicators', 'Pattern Scanner', 'Drawing Tools'],
    links: [{ label: 'Launch Echo Spike', href: '/charts' }],
  },
  {
    dark: false,
    title: 'InstaOptions — Strategy Builder',
    desc: 'Analyse F&O strategies before execution. View payoff charts, manage baskets and simulate positions.',
    tags: ['Payoff Charts', 'Basket Orders', 'Strategy Sim'],
    links: [{ label: 'Open InstaOptions', href: '/instaoptions' }],
  },
]

export function PlatformsSection() {
  return (
    <section className={`${styles.section} ${styles.altBg}`} aria-labelledby="platforms-heading">
      <div className={styles.container}>
        <span className={styles.tag} aria-hidden="true">Trading Platforms</span>
        <h2 id="platforms-heading" className={styles.h2}>
          Trade on any device, anytime, anywhere
        </h2>
        <p className={styles.sub}>
          Powered by cutting-edge FinTech — from mobile to web, our platforms are built for speed and clarity.
        </p>

        <div className={styles.platformGrid}>
          {platforms.map((p) => (
            <article
              key={p.title}
              className={`${styles.platformCard} ${p.dark ? styles.platformDark : styles.platformLight}`}
              aria-labelledby={`platform-${p.title.replace(/\s+/g, '-').toLowerCase()}`}
            >
              <h3
                id={`platform-${p.title.replace(/\s+/g, '-').toLowerCase()}`}
                className={styles.platformTitle}
              >
                {p.title}
              </h3>
              <p className={styles.platformDesc}>{p.desc}</p>

              <ul className={styles.tagRow} aria-label="Key features" role="list">
                {p.tags.map((t) => (
                  <li key={t} className={styles.ptag}>{t}</li>
                ))}
              </ul>

              <div className={styles.platformBtns}>
                {p.links.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    className={p.dark ? styles.btnTeal : styles.btnNavy}
                    {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={`${l.label} — ${p.title}`}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   ACCOUNT OPENING STEPS
   ============================================================ */
const steps = [
  {
    num: '1',
    title: 'Enter Mobile Number',
    desc: 'Start with your phone number. Verify with OTP. Takes under 30 seconds.',
  },
  {
    num: '2',
    title: 'Complete KYC & eSign',
    desc: 'Upload PAN & Aadhaar, link your bank account and eSign your documents — 100% paperless.',
  },
  {
    num: '3',
    title: 'Start Investing',
    desc: 'Download GIGA PRO or open GIGA WEB. Your demat account is live — start trading immediately.',
  },
]

export function StepsSection() {
  return (
    <section className={styles.section} aria-labelledby="steps-heading">
      <div className={styles.container}>
        <span className={styles.tag} aria-hidden="true">Get started</span>
        <h2 id="steps-heading" className={styles.h2}>
          Open your free Demat account in 10 minutes
        </h2>
        <p className={styles.sub}>
          100% paperless. No fees. No queues. Just your PAN, Aadhaar and a smartphone.
        </p>

        <ol className={styles.steps} aria-label="Three steps to open a demat account">
          {steps.map((s) => (
            <li key={s.num} className={styles.step}>
              <div className={styles.stepNum} aria-hidden="true">{s.num}</div>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.desc}</p>
            </li>
          ))}
        </ol>

        <div className={styles.stepsCta}>
          <Link href="/open-demat" className={styles.btnPrimaryLg}>
            Open Free Demat Account
          </Link>
          <Link href="https://nrikyc.gwcindia.in" className={styles.linkMuted}>
            NRI? Open NRI account <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   TOOLS SECTION
   ============================================================ */
const tools = [
  { title: 'SIP Calculator', desc: 'Estimate your mutual fund SIP returns over time.', href: '/calculators/sip' },
  { title: 'SPAN Margin', desc: 'Calculate margin required for F&O positions.', href: '/calculators/span' },
  { title: 'Equity Margin', desc: 'Know VAR + ELM margin for equity trades.', href: '/calculators/equity' },
  { title: 'Lumpsum Returns', desc: 'Calculate one-time investment growth over years.', href: '/calculators/lumpsum' },
]

export function ToolsSection() {
  return (
    <section className={`${styles.section} ${styles.altBg}`} aria-labelledby="tools-heading">
      <div className={styles.container}>
        <span className={styles.tag} aria-hidden="true">Smart Tools</span>
        <h2 id="tools-heading" className={styles.h2}>
          Free tools to plan smarter
        </h2>
        <p className={styles.sub}>
          Calculators and market tools to help you make confident investment decisions.
        </p>
        <ul className={styles.cards4} role="list">
          {tools.map((t) => (
            <li key={t.title}>
              <Link href={t.href} className={styles.toolCard} aria-label={`Open ${t.title}`}>
                <h3 className={styles.toolTitle}>{t.title}</h3>
                <p className={styles.toolDesc}>{t.desc}</p>
                <span className={styles.toolArrow} aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
