import React, { useState, useRef, useEffect, KeyboardEvent } from 'react'
import Link from 'next/link'
import styles from './Navbar.module.css'

interface DropdownItem {
  label: string
  href: string
}

interface NavItem {
  label: string
  href?: string
  dropdown?: DropdownItem[]
}

const navItems: NavItem[] = [
  {
    label: 'Invest',
    dropdown: [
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
    label: 'Platforms',
    dropdown: [
      { label: 'GIGA PRO — Mobile App', href: '/mobile-trading' },
      { label: 'GIGA WEB — Web Terminal', href: '/giga-web' },
      { label: 'Echo Spike — Charts', href: '/charts' },
      { label: 'InstaOptions', href: '/instaoptions' },
      { label: 'Goodwill API', href: '/api' },
    ],
  },
  { label: 'Research', href: '/research' },
  { label: 'IPO', href: '/ipo' },
  {
    label: 'Tools',
    dropdown: [
      { label: 'SIP Calculator', href: '/calculators/sip' },
      { label: 'SPAN Margin Calculator', href: '/calculators/span' },
      { label: 'Equity Margin Calculator', href: '/calculators/equity' },
      { label: 'Lumpsum Calculator', href: '/calculators/lumpsum' },
      { label: 'SWP Calculator', href: '/calculators/swp' },
    ],
  },
  { label: 'Blog', href: '/blog' },
]

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close on Escape key (WCAG 2.1.1)
  function handleKeyDown(e: KeyboardEvent, label: string) {
    if (e.key === 'Escape') setOpenMenu(null)
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setOpenMenu(openMenu === label ? null : label)
    }
  }

  return (
    <header className={styles.header} role="banner">
      <nav
        ref={navRef}
        className={styles.nav}
        aria-label="Main navigation"
      >
        <div className={styles.container}>

          {/* Logo */}
          <Link
            href="/"
            className={styles.logo}
            aria-label="Goodwill Wealth Management — Go to homepage"
          >
            <span className={styles.logoIcon} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M3 17l4-8 4 6 3-4 4 6H3z"/>
              </svg>
            </span>
            <span className={styles.logoText}>
              Goodwill <em>Wealth</em>
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className={styles.navLinks} role="list">
            {navItems.map((item) => (
              <li key={item.label} className={styles.navItem}>
                {item.dropdown ? (
                  <>
                    <button
                      className={styles.navBtn}
                      aria-haspopup="true"
                      aria-expanded={openMenu === item.label}
                      aria-controls={`dropdown-${item.label}`}
                      onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                      onKeyDown={(e) => handleKeyDown(e, item.label)}
                    >
                      {item.label}
                      <svg
                        className={`${styles.chevron} ${openMenu === item.label ? styles.chevronOpen : ''}`}
                        width="12" height="12" viewBox="0 0 12 12"
                        aria-hidden="true" focusable="false"
                      >
                        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                      </svg>
                    </button>
                    {openMenu === item.label && (
                      <ul
                        id={`dropdown-${item.label}`}
                        className={styles.dropdown}
                        role="menu"
                        aria-label={`${item.label} submenu`}
                      >
                        {item.dropdown.map((sub) => (
                          <li key={sub.href} role="none">
                            <Link
                              href={sub.href}
                              className={styles.dropdownLink}
                              role="menuitem"
                              onClick={() => setOpenMenu(null)}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={item.href!} className={styles.navLink}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* CTA buttons */}
          <div className={styles.navCta}>
            <Link href="/login" className={styles.btnOutline}>
              Login
            </Link>
            <Link href="/open-demat" className={styles.btnPrimary}>
              Open Free Demat
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={styles.hamburger}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span aria-hidden="true" className={`${styles.bar} ${mobileOpen ? styles.bar1Open : ''}`}/>
            <span aria-hidden="true" className={`${styles.bar} ${mobileOpen ? styles.bar2Open : ''}`}/>
            <span aria-hidden="true" className={`${styles.bar} ${mobileOpen ? styles.bar3Open : ''}`}/>
          </button>
        </div>

        {/* Mobile Nav Panel */}
        {mobileOpen && (
          <div
            id="mobile-nav"
            className={styles.mobileNav}
            role="navigation"
            aria-label="Mobile navigation"
          >
            <ul role="list">
              {navItems.map((item) => (
                <li key={item.label}>
                  {item.dropdown ? (
                    <>
                      <button
                        className={styles.mobileNavBtn}
                        aria-expanded={openMenu === item.label}
                        onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                      >
                        {item.label}
                      </button>
                      {openMenu === item.label && (
                        <ul className={styles.mobileDropdown} role="list">
                          {item.dropdown.map((sub) => (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                className={styles.mobileDropdownLink}
                                onClick={() => { setMobileOpen(false); setOpenMenu(null) }}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href!}
                      className={styles.mobileNavLink}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li className={styles.mobileCta}>
                <Link href="/open-demat" className={styles.btnPrimary} onClick={() => setMobileOpen(false)}>
                  Open Free Demat Account
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
