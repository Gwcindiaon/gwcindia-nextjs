import styles from './TestimonialsResearch.module.css'

/* ============================================================
   TESTIMONIALS
   ============================================================ */
const testimonials = [
  {
    initials: 'RJ',
    name: 'Rajasekaran',
    location: 'Madurai, Tamil Nadu',
    rating: 5,
    quote:
      'Very good customer-friendly service. I have been immensely benefited by their valuable and timely advice on markets. Most advice proved right even in negative markets.',
  },
  {
    initials: 'KJ',
    name: 'Kumaraguru Jayavelu',
    location: 'Chennai, Tamil Nadu',
    rating: 5,
    quote:
      'Their video presentations are very useful and highly accurate. I have gained tremendous knowledge through Goodwill\'s educational content and research calls.',
  },
  {
    initials: 'AM',
    name: 'Aravind M.',
    location: 'Coimbatore, Tamil Nadu',
    rating: 5,
    quote:
      'Switched to Goodwill for the lowest brokerage and never looked back. The GIGA PRO app is clean, fast and has everything I need for daily trading and SIPs.',
  },
  {
    initials: 'PK',
    name: 'Priya K.',
    location: 'Bengaluru, Karnataka',
    rating: 5,
    quote:
      'The commodity research team\'s calls have been remarkably accurate. Goodwill\'s Telegram channels are my daily reference before every MCX trading session.',
  },
]

export function TestimonialsSection() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className={styles.container}>
        <span className={styles.tag} aria-hidden="true">Client Stories</span>
        <h2 id="testimonials-heading" className={styles.h2}>
          Trusted by 2 lakh+ investors across India
        </h2>
        <p className={styles.sub}>
          Real stories from investors who grew their wealth with Goodwill Wealth Management.
        </p>

        <ul className={styles.grid} role="list">
          {testimonials.map((t) => (
            <li key={t.name} className={styles.card}>
              {/* Star rating — accessible text */}
              <div
                className={styles.stars}
                aria-label={`Rating: ${t.rating} out of 5 stars`}
                role="img"
              >
                {'★'.repeat(t.rating)}
                <span className="sr-only">{t.rating} out of 5 stars</span>
              </div>

              <blockquote className={styles.quote}>
                <p>{t.quote}</p>
              </blockquote>

              <footer className={styles.author}>
                <div
                  className={styles.avatar}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <cite className={styles.name}>{t.name}</cite>
                  <p className={styles.loc}>{t.location}</p>
                </div>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ============================================================
   RESEARCH / TELEGRAM CHANNELS
   ============================================================ */
const channels = [
  { emoji: '📈', name: 'MCX Mini Calls', href: 'https://t.me/GWC_McxMini' },
  { emoji: '🔥', name: 'MCX Mega Calls', href: 'https://t.me/GWM_McxMega' },
  { emoji: '⚡', name: 'Index Options', href: 'https://t.me/GWM_IndexOption' },
  { emoji: '📊', name: 'Index Futures', href: 'https://t.me/GWM_IndexFuture' },
  { emoji: '🎯', name: 'Stock Options', href: 'https://t.me/GWM_StockOption' },
  { emoji: '💼', name: 'Stock Futures', href: 'https://t.me/GWM_FutureStock' },
  { emoji: '💰', name: 'Equity Cash', href: 'https://t.me/GWM_EquityCash' },
  { emoji: '📰', name: 'Market News', href: 'https://t.me/Goodwill_market_news' },
  { emoji: '🚚', name: 'Delivery Calls', href: 'https://t.me/GWM_DeliveryCalls' },
  { emoji: '⭐', name: 'Index Spl Calls', href: 'https://t.me/GWM_Indxopt_Spl_Call' },
  { emoji: '🛢️', name: 'MCX Options', href: 'https://t.me/GWM_McxOption' },
]

export function ResearchSection() {
  return (
    <section className={styles.resSection} aria-labelledby="research-heading">
      <div className={styles.container}>
        <span className={styles.tagLight} aria-hidden="true">Research &amp; Insights</span>
        <h2 id="research-heading" className={styles.h2Light}>
          Expert research calls, delivered instantly
        </h2>
        <p className={styles.subLight}>
          Subscribe to our Telegram channels for live market calls across all segments — from MCX to Index Options.
        </p>

        <ul className={styles.tgGrid} role="list">
          {channels.map((c) => (
            <li key={c.name}>
              <a
                href={c.href}
                className={styles.tgCard}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Join ${c.name} on Telegram (opens in new tab)`}
              >
                <span className={styles.tgEmoji} aria-hidden="true">{c.emoji}</span>
                <span className={styles.tgName}>{c.name}</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://t.me/GWM_McxOption"
              className={`${styles.tgCard} ${styles.tgCardHighlight}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join all Goodwill research channels on Telegram (opens in new tab)"
            >
              <span className={styles.tgEmoji} aria-hidden="true">✉️</span>
              <span className={styles.tgName}>Join All Channels</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
