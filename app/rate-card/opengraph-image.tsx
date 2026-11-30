import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '@/lib/og-card'
import { siteName } from '@/lib/site'

// see app/opengraph-image.tsx
export const runtime = 'edge'

export const alt = `Freelance rate card — ${siteName}`
export const size = ogSize
export const contentType = 'image/png'

/** No prices in the image: the renderer's font is not certain to have the rupee sign. */
export default function RateCardOpengraphImage() {
  return new ImageResponse(
    (
      <OgCard
        kicker={`Freelance developer · ${siteName}`}
        title="Rate card"
        line="Websites, landing pages, dashboards and full-stack web apps."
        tags={['React', 'Next.js', 'GSAP', 'Node']}
      />
    ),
    size,
  )
}
