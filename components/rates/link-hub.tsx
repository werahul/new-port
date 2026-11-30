import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowDown,
  ArrowUpRight,
  FolderOpen,
  Globe,
  IndianRupee,
  LayoutGrid,
  ListOrdered,
  MessageCircle,
  Plus,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { ScrollLink } from '@/components/lab/scroll-link'
import { about, profile, socials } from '@/content/lab'
import {
  estimates,
  extras,
  formatInr,
  lowestPrice,
  processSteps,
  rateIntro,
  services,
} from '@/content/rates'
import { HubStage } from './hub-stage'

const hourly = extras.find((e) => e.suffix === '/hour')

/** In-page destinations, in the order the sections appear below. */
const rows: { to: string; icon: LucideIcon; label: string; detail: string; tone: string }[] = [
  {
    to: 'pricing',
    icon: IndianRupee,
    label: 'Pricing',
    detail: `from ${formatInr(lowestPrice)}`,
    tone: 'peach',
  },
  {
    to: 'security',
    icon: ShieldCheck,
    label: 'Security first',
    detail: 'before it goes online',
    tone: 'sage',
  },
  {
    to: 'services',
    icon: LayoutGrid,
    label: 'Services',
    detail: `${services.length} kinds of build`,
    tone: 'lavender',
  },
  {
    to: 'extras',
    icon: Plus,
    label: 'Additional services',
    detail: hourly ? `from ${formatInr(hourly.amount)}/hour` : '',
    tone: 'blue',
  },
  {
    to: 'process',
    icon: ListOrdered,
    label: 'Process',
    detail: `${processSteps.length} steps`,
    tone: 'peach',
  },
]

function Intro() {
  return (
    <>
      <p className="r-hub-status">
        <span className="l-status">
          <span className="l-status-dot" aria-hidden="true" />
          {rateIntro.status}
        </span>
      </p>
      <h1 id="rates-title" className="l-display r-name">
        <span className="l-line">
          <span>{profile.fullName}</span>
        </span>
        <span className="l-sr"> — freelance rate card</span>
      </h1>
      <p className="r-hub-role">
        <span>{rateIntro.role}</span>
        <span>{profile.location}</span>
        <span>{rateIntro.experience}</span>
      </p>
      <p className="r-hub-line">{rateIntro.statement}</p>
      <p className="r-hub-usp">
        <ShieldCheck aria-hidden="true" size={19} strokeWidth={2} />
        {rateIntro.usp}
      </p>
    </>
  )
}

function Links() {
  return (
    <>
      <ul className="r-rows">
        {rows.map((r) => (
          <li key={r.to}>
            <ScrollLink to={r.to} className="r-row" data-tone={r.tone}>
              <span className="r-row-icon" aria-hidden="true">
                <r.icon size={19} strokeWidth={2} />
              </span>
              <span className="r-row-label">{r.label}</span>
              <span className="r-row-detail">{r.detail}</span>
              <span className="r-row-go" data-dir="down" aria-hidden="true">
                <ArrowDown size={18} strokeWidth={2} />
              </span>
            </ScrollLink>
          </li>
        ))}
        <li>
          <Link href="/#work" className="r-row" data-tone="paper">
            <span className="r-row-icon" aria-hidden="true">
              <FolderOpen size={19} strokeWidth={2} />
            </span>
            <span className="r-row-label">Selected work</span>
            <span className="r-row-detail">on the portfolio</span>
            <span className="r-row-go" aria-hidden="true">
              <ArrowUpRight size={18} strokeWidth={2} />
            </span>
          </Link>
        </li>
        <li>
          <a
            href={rateIntro.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="r-row"
            data-tone="ink"
          >
            <span className="r-row-icon" aria-hidden="true">
              <MessageCircle size={19} strokeWidth={2} />
            </span>
            <span className="r-row-label">Chat on WhatsApp</span>
            <span className="r-row-detail">say hello</span>
            <span className="r-row-go" aria-hidden="true">
              <ArrowUpRight size={18} strokeWidth={2} />
            </span>
            <span className="l-sr"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>

      <ul className="r-icons" aria-label="Elsewhere">
        {socials.map((s) => {
          const external = s.href.startsWith('http')
          return (
            <li key={s.label}>
              <a
                href={s.href}
                title={s.label}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <s.icon aria-hidden="true" size={20} strokeWidth={2} />
                <span className="l-sr">
                  {s.label}
                  {external ? ' (opens in a new tab)' : ''}
                </span>
              </a>
            </li>
          )
        })}
        <li>
          <Link href="/" title="Portfolio">
            <Globe aria-hidden="true" size={20} strokeWidth={2} />
            <span className="l-sr">Portfolio</span>
          </Link>
        </li>
      </ul>
    </>
  )
}

/**
 * The cover: a profile, a one-question estimator and a stack of links, as on a
 * link-in-bio page. Every row leads to a section below, so nothing on the card
 * is hidden behind a tap.
 */
export function LinkHub() {
  return (
    <HubStage
      options={estimates}
      intro={<Intro />}
      portrait={
        <Image
          src={about.portrait.src}
          width={about.portrait.width}
          height={about.portrait.height}
          sizes="(min-width: 1024px) 320px, 220px"
          alt={`Portrait of ${profile.fullName}`}
          priority
        />
      }
      links={<Links />}
    />
  )
}
