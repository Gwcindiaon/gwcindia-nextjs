import { useState, FormEvent } from 'react'
import styles from './CTASection.module.css'

export default function CTASection() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Please enter a valid 10-digit Indian mobile number starting with 6–9.')
      return
    }
    setDone(true)
  }

  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className={styles.inner}>
        <h2 id="cta-heading" className={styles.heading}>
          Your trusted broker, right around the corner
        </h2>
        <p className={styles.sub}>
          Join 2 lakh+ investors. Zero account opening fee. Brokerage at just ₹15 per order.
        </p>

        {!done ? (
          <form
            onSubmit={handleSubmit}
            className={styles.form}
            aria-label="Open free demat account — bottom form"
            noValidate
          >
            <div className={styles.row}>
              <label htmlFor="cta-phone" className="sr-only">
                Mobile number (10 digits, starts with 6–9)
              </label>
              <input
                id="cta-phone"
                type="tel"
                inputMode="numeric"
                className={`${styles.input} ${error ? styles.inputError : ''}`}
                placeholder="Enter your 10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                aria-required="true"
                aria-invalid={!!error}
                aria-describedby={error ? 'cta-error' : 'cta-hint'}
                maxLength={10}
                autoComplete="tel-national"
              />
              <button type="submit" className={styles.btn}>
                Open Free Demat <span aria-hidden="true">→</span>
              </button>
            </div>

            <p id="cta-hint" className={styles.hint}>
              By submitting, you agree to receive updates on WhatsApp. You may also receive a call from our team.
            </p>

            {error && (
              <p
                id="cta-error"
                className={styles.error}
                role="alert"
                aria-live="polite"
              >
                <span aria-hidden="true">⚠ </span>{error}
              </p>
            )}
          </form>
        ) : (
          <div
            className={styles.success}
            role="alert"
            aria-live="assertive"
          >
            <span aria-hidden="true">✓ </span>
            Thank you! Our team will call you shortly to complete your free demat account opening.
          </div>
        )}
      </div>
    </section>
  )
}
