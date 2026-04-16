import Link from 'next/link'
import styles from './Footer.module.css'

const footerNav = [
  {
    heading: 'Invest In',
    links: [
      { label: 'Equity', href: '/equity' },
      { label: 'Futures & Options', href: '/derivatives' },
      { label: 'Commodities', href: '/commodity' },
      { label: 'Currency', href: '/currency' },
      { label: 'Mutual Funds', href: '/mutual-funds' },
      { label: 'IPO', href: '/ipo' },
      { label: 'SLBM', href: '/slbm' },
    ],
  },
  {
    heading: 'Platforms',
    links: [
      { label: 'GIGA PRO App', href: '/mobile-trading' },
      { label: 'GIGA WEB Terminal', href: '/giga-web' },
      { label: 'Echo Spike Charts', href: '/charts' },
      { label: 'InstaOptions', href: '/instaoptions' },
      { label: 'Goodwill API', href: '/api' },
      { label: 'SmartPAYZ', href: 'https://smartpayz.gwcindia.in/smartpayz/' },
      { label: 'Smart IPO', href: 'https://ipo.gwcindia.in/v2/' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '/about-us' },
      { label: 'Company Profile', href: '/company-profile' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact Us', href: '/contact-us' },
      { label: 'Partner Us', href: '/partner-us' },
      { label: 'Research', href: '/research' },
      { label: 'Get Training', href: '/get-training' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    heading: 'Legal & Tools',
    links: [
      { label: 'Disclaimer', href: '/disclaimer' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
      { label: 'Investor Charter', href: '/invester-charter' },
      { label: 'Risk Disclosure', href: '/risk-disclosure' },
      { label: 'PMLA Policy', href: '/pmla' },
      { label: 'SEBI SCORES', href: 'https://scores.sebi.gov.in' },
      { label: 'Smart ODR', href: 'https://smartodr.in/login' },
    ],
  },
]

const regData = [
  { label: 'SEBI Regn.', value: 'INZ000177036' },
  { label: 'NSE', value: '90097' },
  { label: 'BSE', value: '6648' },
  { label: 'MCX', value: '11095' },
  { label: 'MSEI', value: '11240' },
  { label: 'CDSL DP ID', value: '12084200' },
  { label: 'CDSL Regn.', value: 'IN-DP-CDSL-309-2017' },
  { label: 'Research Analyst', value: 'INH200005179' },
  { label: 'MF ARN', value: '182218' },
  { label: 'ISO', value: '27001:2022' },
]

const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/gwcindia', abbr: 'Fb' },
  { label: 'Twitter / X', href: 'https://twitter.com/GOODWILLGWC', abbr: 'Tw' },
  { label: 'YouTube', href: 'https://www.youtube.com/c/GoodWillwealthmanagementpvtltd', abbr: 'Yt' },
  { label: 'Instagram', href: 'https://www.instagram.com/goodwill_wealth_management/', abbr: 'Ig' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/goodwill-wealth-management/', abbr: 'Li' },
]

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>

        {/* Brand + social */}
        <div className={styles.brand}>
          <p className={styles.logo}>
            Goodwill <em>Wealth</em>
          </p>
          <p className={styles.brandDesc}>
            Started in 2008, Goodwill Wealth Management Pvt. Ltd. serves 2 lakh+ investors through 100+ branches and 650+ professionals across India. Your trusted stock broker, right around the corner.
          </p>
          <nav aria-label="Social media links">
            <ul className={styles.social} role="list">
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className={styles.socBtn}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Goodwill Wealth Management on ${s.label} (opens in new tab)`}
                  >
                    <span aria-hidden="true">{s.abbr}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* App download links */}
          <div className={styles.appLinks}>
            <a
              href="https://play.google.com/store/apps/details?id=com.codifi.goodwill"
              className={styles.appBtn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download GIGA PRO on Google Play Store (opens in new tab)"
            >
              <span aria-hidden="true">▶</span>
              <span>
                <span className={styles.appBtnSub}>Get it on</span>
                <span className={styles.appBtnName}>Google Play</span>
              </span>
            </a>
            <a
              href="https://apps.apple.com/in/app/giga-pro/id6472715838"
              className={styles.appBtn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download GIGA PRO on Apple App Store (opens in new tab)"
            >
              <span aria-hidden="true">⬛</span>
              <span>
                <span className={styles.appBtnSub}>Download on the</span>
                <span className={styles.appBtnName}>App Store</span>
              </span>
            </a>
          </div>
        </div>

        {/* Nav columns */}
        {footerNav.map((col) => (
          <nav key={col.heading} aria-labelledby={`footer-nav-${col.heading.replace(/\s/g, '-')}`}>
            <h3
              id={`footer-nav-${col.heading.replace(/\s/g, '-')}`}
              className={styles.colHeading}
            >
              {col.heading}
            </h3>
            <ul className={styles.colLinks} role="list">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className={styles.colLink}
                    {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {l.label}
                    {l.href.startsWith('http') && (
                      <span className="sr-only"> (opens in new tab)</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Regulatory & disclosures */}
      <div className={styles.regSection}>
        <div className={styles.container}>

          {/* Risk disclosure — SEBI mandated */}
          <div className={styles.riskBox} role="note" aria-label="SEBI mandated risk disclosure">
            <p className={styles.riskTitle}>Risk Disclosures on Derivatives</p>
            <ul className={styles.riskList}>
              <li>9 out of 10 individual traders in equity Futures and Options segment incurred net losses.</li>
              <li>On average, loss-makers registered a net trading loss close to ₹50,000.</li>
              <li>Over and above net trading losses, loss-makers expended an additional 28% as transaction costs.</li>
              <li>Those making net trading profits incurred between 15% to 50% of such profits as transaction costs.</li>
            </ul>
            <p className={styles.riskSource}>
              Source: <a href="https://www.sebi.gov.in/reports-and-statistics/research/jan-2023/study-analysis-of-profit-and-loss-of-individual-traders-dealing-in-equity-fando-segment_67525.html" target="_blank" rel="noopener noreferrer" className={styles.riskLink}>SEBI study dated January 25, 2023</a> on Analysis of Profit and Loss of Individual Traders dealing in equity F&O Segment.
            </p>
          </div>

          {/* Investor attention */}
          <div className={styles.attentionBox} role="note" aria-label="Attention investor notice">
            <p className={styles.riskTitle}>Attention Investor</p>
            <p>
              Procedure to file a complaint on{' '}
              <a href="https://scores.sebi.gov.in/#main-content" target="_blank" rel="noopener noreferrer" className={styles.riskLink}>SEBI SCORES 2.0</a>:
              Register on SEBI SCORES 2.0. Mandatory details: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of grievances.
            </p>
            <p style={{ marginTop: '8px' }}>
              Click to learn about the process for submitting a complaint on the{' '}
              <a href="https://smartodr.in/login/" target="_blank" rel="noopener noreferrer" className={styles.riskLink}>ODR platform (opens in new tab)</a>.
            </p>
          </div>

          {/* Regulatory registration */}
          <div className={styles.regStrip} aria-label="Regulatory registration details">
            <dl className={styles.regGrid}>
              {regData.map((r) => (
                <div key={r.label} className={styles.regItem}>
                  <dt className={styles.regLabel}>{r.label}</dt>
                  <dd className={styles.regValue}>{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Bottom bar */}
          <div className={styles.bottomBar}>
            <p className={styles.copyright}>
              © 2025 Goodwill Wealth Management Pvt. Ltd. · No. 73, First Floor, Tarana Complex, Sardar Patel Road, Guindy, Chennai – 600032
            </p>
            <p className={styles.copyright}>
              Grievance:{' '}
              <a href="mailto:complianceofficer@gwcindia.in" className={styles.mailLink}>
                complianceofficer@gwcindia.in
              </a>
              {' '} · Admin:{' '}
              <a href="mailto:admin@gwcindia.in" className={styles.mailLink}>
                admin@gwcindia.in
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
