import { useState, FormEvent } from 'react'
import Link from 'next/link'
import styles from './HeroSection.module.css'

const stats = [
  { value: '₹0', label: 'Account Opening Fee' },
  { value: '2L+', label: 'Trusted Investors' },
  { value: '₹15', label: 'Brokerage Per Order' },
  { value: '100+', label: 'Branch Locations' },
]

const marketCards = [
  { name: 'NIFTY 50', sub: 'NSE Index', val: '22,450.75', chg: '+96.40 (0.43%)', up: true },
  { name: 'SENSEX', sub: 'BSE Index', val: '74,012.30', chg: '+280.10 (0.38%)', up: true },
  { name: 'MCX GOLD', sub: 'Commodity', val: '₹71,250', chg: '+392 (0.55%)', up: true },
  { name: 'BANK NIFTY', sub: 'NSE Index', val: '48,301.20', chg: '−102.40 (0.21%)', up: false },
]

export default function HeroSection() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    // Validation — not just color-based (WCAG 3.3.1)
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Please enter a valid 10-digit Indian mobile number (starting with 6–9).')
      return
    }
    setSubmitted(true)
  }

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.container}>
        {/* Left content */}
        <div className={styles.left}>
          <div className={styles.badge} aria-label="Award: ET Excellence 2023 — Best Share Broking Company">
            <span className={styles.dot} aria-hidden="true" />
            ET Excellence 2023 · Trusted Since 2008
          </div>

          <h1 id="hero-heading" className={styles.heading}>
            Grow Your Wealth<br />
            with <em className={styles.accent}>Goodwill</em><br />
            Wealth Management
          </h1>

          <p className={styles.sub}>
            Trade Equity, F&amp;O, Commodity &amp; Currency. Invest in Mutual Funds.
            One powerful platform — built for every Indian investor.
          </p>

          {/* Demat signup form — accessible labels, error handling */}
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className={styles.form}
              noValidate
              aria-label="Open free demat account — enter your mobile number"
            >
              <div className={styles.inputWrap}>
                <label htmlFor="hero-phone" className={styles.inputLabel}>
                  Mobile number
                </label>
                <div className={styles.inputRow}>
                  <div className={styles.inputGroup}>
                    <span className={styles.prefix} aria-hidden="true">+91</span>
                    <input
                      id="hero-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      className={`${styles.input} ${error ? styles.inputError : ''}`}
                      placeholder="Enter 10-digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      aria-required="true"
                      aria-invalid={!!error}
                      aria-describedby={error ? 'hero-phone-error' : 'hero-phone-hint'}
                      maxLength={10}
                    />
                  </div>
                  <button type="submit" className={styles.cta}>
                    Open Free Demat
                  </button>
                </div>

                {/* Hint text */}
                <p id="hero-phone-hint" className={styles.hint}>
                  No charges. You may receive a WhatsApp update and a call from our team.
                </p>

                {/* Error message — text-based, not color-only (WCAG 1.4.1, 3.3.1) */}
                {error && (
                  <p
                    id="hero-phone-error"
                    className={styles.errorMsg}
                    role="alert"
                    aria-live="polite"
                  >
                    <span aria-hidden="true">⚠ </span>{error}
                  </p>
                )}
              </div>
            </form>
          ) : (
            <div
              className={styles.successMsg}
              role="alert"
              aria-live="assertive"
              aria-label="Account opening request submitted successfully"
            >
              <span aria-hidden="true">✓ </span>
              Thank you! Our team will call you shortly to complete your free demat account opening.
            </div>
          )}

          {/* Stats */}
          <dl className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt className={styles.statVal}>{s.value}</dt>
                <dd className={styles.statLabel}>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: market cards */}
        <aside className={styles.right} aria-label="Live market snapshot">
          <ul className={styles.cardList} role="list">
            {marketCards.map((m) => (
              <li key={m.name} className={styles.marketCard}>
                <div>
                  <p className={styles.mktName}>{m.name}</p>
                  <p className={styles.mktSub}>{m.sub}</p>
                </div>
                <div className={styles.mktRight}>
                  <p className={styles.mktVal}>{m.val}</p>
                  <span
                    className={`${styles.mktChg} ${m.up ? styles.up : styles.down}`}
                    aria-label={`${m.up ? 'Up' : 'Down'} ${m.chg}`}
                  >
                    {m.up ? '▲' : '▼'} {m.chg}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.awardsStrip} aria-label="Award recognition">
            <span aria-hidden="true" className={styles.awardIcon}>🏆</span>
            <p>
              <strong>ET Excellence Award 2023</strong> — Best Share Broking Company.
              Awarded by NSE, BSE &amp; MCX.
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
