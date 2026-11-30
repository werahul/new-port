import Link from 'next/link'
import { profile } from '@/content/lab'

/** The page's last line, on every route. */
export function LabFooter({
  topHref = '#top',
  ratesLink = true,
}: {
  topHref?: string
  /** off on the rate card itself */
  ratesLink?: boolean
}) {
  const year = new Date().getFullYear()
  return (
    <footer className="l-wrap l-foot">
      <span>
        © {year} {profile.fullName}
      </span>
      <span className="l-foot-links">
        {ratesLink && <Link href="/rate-card">Rate card</Link>}
        <a href={topHref}>
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </span>
    </footer>
  )
}
