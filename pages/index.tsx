import type { NextPage, GetStaticProps } from 'next'
import Head from 'next/head'
import Navbar from '../components/Navbar'
import TickerBar from '../components/TickerBar'
import HeroSection from '../components/HeroSection'
import {
  StatsBand,
  ServicesSection,
  PlatformsSection,
  StepsSection,
  ToolsSection,
} from '../components/Sections'
import {
  TestimonialsSection,
  ResearchSection,
} from '../components/TestimonialsResearch'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

const Home: NextPage = () => {
  return (
    <>
      <Head>
        {/* Primary SEO */}
        <title>Goodwill Wealth Management — Your Trusted Stock Broker Since 2008</title>
        <meta
          name="description"
          content="Open a free Demat account with Goodwill Wealth Management. Trade Equity, F&O, Commodity & Currency. Invest in Mutual Funds. Lowest brokerage at ₹15/order. 2 lakh+ investors trust us."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="keywords" content="stock broker India, demat account, mutual funds, equity trading, F&O, commodity trading, Goodwill Wealth Management, GIGA PRO, low brokerage" />
        <meta name="author" content="Goodwill Wealth Management Pvt. Ltd." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.gwcindia.in/" />

        {/* Open Graph */}
        <meta property="og:title" content="Goodwill Wealth Management — Your Trusted Stock Broker" />
        <meta property="og:description" content="Open a free Demat account. Trade Equity, F&O, Commodity & Currency. Lowest brokerage at ₹15/order. 2 lakh+ investors." />
        <meta property="og:url" content="https://www.gwcindia.in/" />
        <meta property="og:image" content="https://www.gwcindia.in/og-image.jpg" />
        <meta property="og:image:alt" content="Goodwill Wealth Management — India's Trusted Stock Broker" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@GOODWILLGWC" />
        <meta name="twitter:title" content="Goodwill Wealth Management — Your Trusted Stock Broker" />
        <meta name="twitter:description" content="Open a free Demat account. ₹15/order brokerage. 2 lakh+ investors." />
        <meta name="twitter:image" content="https://www.gwcindia.in/og-image.jpg" />
        <meta name="twitter:image:alt" content="Goodwill Wealth Management — India's Trusted Stock Broker" />

        {/* Structured Data — Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FinancialService',
              name: 'Goodwill Wealth Management Pvt. Ltd.',
              url: 'https://www.gwcindia.in',
              logo: 'https://www.gwcindia.in/logo.png',
              description:
                'SEBI-registered stock broker offering equity, F&O, commodity, currency trading and mutual fund investments.',
              foundingDate: '2008',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'No. 73, First Floor, Tarana Complex, Sardar Patel Road',
                addressLocality: 'Guindy',
                addressRegion: 'Tamil Nadu',
                postalCode: '600032',
                addressCountry: 'IN',
              },
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  telephone: '+91-8012278000',
                  contactType: 'sales',
                  areaServed: 'IN',
                },
                {
                  '@type': 'ContactPoint',
                  telephone: '+91-7530009999',
                  contactType: 'customer service',
                  areaServed: 'IN',
                },
              ],
              sameAs: [
                'https://www.facebook.com/gwcindia',
                'https://twitter.com/GOODWILLGWC',
                'https://www.youtube.com/c/GoodWillwealthmanagementpvtltd',
                'https://www.instagram.com/goodwill_wealth_management/',
                'https://www.linkedin.com/company/goodwill-wealth-management/',
              ],
            }),
          }}
        />

        {/* Structured Data — WebSite (enables sitelinks searchbox) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              url: 'https://www.gwcindia.in',
              name: 'Goodwill Wealth Management',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://www.gwcindia.in/search?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </Head>

      {/*
        Semantic page structure:
        - <header> in Navbar (role="banner")
        - <main id="main-content"> — skip link target
        - <footer> in Footer (role="contentinfo")
        All sections use <section> with aria-labelledby pointing to their <h2>
      */}
      <Navbar />
      <TickerBar />

      <main id="main-content" tabIndex={-1}>
        {/* Hero — primary CTA */}
        <HeroSection />

        {/* Trust indicators */}
        <StatsBand />

        {/* Services offered */}
        <ServicesSection />

        {/* Trading platforms */}
        <PlatformsSection />

        {/* Research channels */}
        <ResearchSection />

        {/* Account opening steps */}
        <StepsSection />

        {/* Calculators & tools */}
        <ToolsSection />

        {/* Social proof */}
        <TestimonialsSection />

        {/* Final CTA */}
        <CTASection />
      </main>

      <Footer />
    </>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  // In production: fetch live market data, research reports, etc.
  return {
    props: {},
    // Revalidate every 60 seconds for ISR (Incremental Static Regeneration)
    revalidate: 60,
  }
}

export default Home
