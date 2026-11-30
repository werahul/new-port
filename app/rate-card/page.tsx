import type { Metadata, Viewport } from 'next'
import { LabFooter } from '@/components/lab/footer'
import { JsonLd } from '@/components/lab/json-ld'
import { LinkHub } from '@/components/rates/link-hub'
import {
  Extras,
  Pricing,
  Process,
  RateContact,
  Security,
  Services,
  Stack,
  Why,
} from '@/components/rates/sections'
import { formatInr, lowestPrice } from '@/content/rates'
import { siteName } from '@/lib/site'
import { rateCardJsonLd } from '@/lib/structured-data'
import './rate-card.css'

const title = 'Freelance Rate Card'
const description = `Freelance web development by ${siteName}: websites, landing pages, dashboards and full-stack web apps. Packages start at ${formatInr(lowestPrice)}.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/rate-card' },
  // images come from ./opengraph-image.tsx; siteName and locale are restated
  // because a page-level openGraph object replaces the root one wholesale
  openGraph: {
    type: 'website',
    url: '/rate-card',
    title,
    description,
    siteName,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = {
  themeColor: '#FAF7F2',
  colorScheme: 'light',
}

/**
 * The rate card — the page sent to prospective clients. It opens as a stack of
 * links and reads on as a studio profile. No 3D world here: it has to load at
 * once on whatever phone the link was opened on.
 */
export default function RateCardPage() {
  return (
    <div className="r-page">
      <JsonLd data={rateCardJsonLd(title, description)} />
      <LinkHub />
      <Pricing />
      <Security />
      <Services />
      <Stack />
      <Extras />
      <Process />
      <Why />
      <RateContact />
      <LabFooter topHref="#main" ratesLink={false} />
    </div>
  )
}
