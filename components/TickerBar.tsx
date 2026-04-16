import styles from './TickerBar.module.css'

const tickers = [
  { sym: 'NIFTY 50', val: '22,450.75', chg: '+0.43%', up: true },
  { sym: 'SENSEX', val: '74,012.30', chg: '+0.38%', up: true },
  { sym: 'BANK NIFTY', val: '48,301.20', chg: '-0.21%', up: false },
  { sym: 'MCX GOLD', val: '₹71,250', chg: '+0.55%', up: true },
  { sym: 'MCX SILVER', val: '₹82,400', chg: '-0.18%', up: false },
  { sym: 'CRUDE OIL', val: '₹6,845', chg: '+1.12%', up: true },
  { sym: 'RELIANCE', val: '₹2,912', chg: '+0.67%', up: true },
  { sym: 'TCS', val: '₹3,481', chg: '-0.33%', up: false },
  { sym: 'HDFC BANK', val: '₹1,648', chg: '+0.92%', up: true },
  { sym: 'MIDCAP 100', val: '46,210', chg: '+0.28%', up: true },
]

export default function TickerBar() {
  return (
    /* role="marquee" suppressed — using aria-label + aria-live="off" to avoid
       screen reader announcement of scrolling content per WCAG 2.2.2 */
    <div
      className={styles.bar}
      aria-label="Live market prices — use the Research section for full market data"
      role="region"
    >
      {/* Hidden static list for screen readers — they get data without the scroll */}
      <ul className="sr-only" aria-label="Current market indices">
        {tickers.map((t) => (
          <li key={t.sym}>
            {t.sym}: {t.val}, {t.up ? 'up' : 'down'} {t.chg}
          </li>
        ))}
      </ul>

      {/* Visual scrolling ticker — hidden from screen readers */}
      <div className={styles.track} aria-hidden="true">
        {/* Duplicate for seamless loop */}
        {[...tickers, ...tickers].map((t, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.sym}>{t.sym}</span>
            <span className={styles.val}>{t.val}</span>
            <span className={t.up ? styles.up : styles.down}>
              {t.up ? '▲' : '▼'} {t.chg}
            </span>
            <span className={styles.sep} aria-hidden="true">|</span>
          </span>
        ))}
      </div>
    </div>
  )
}
