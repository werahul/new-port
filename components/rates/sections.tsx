import { Fragment } from 'react'
import Link from 'next/link'
import {
  AlertTriangle,
  ArrowRight,
  FileLock,
  Globe,
  KeyRound,
  Mail,
  MessageCircle,
  Server,
  ShieldCheck,
  TextCursorInput,
  type LucideIcon,
} from 'lucide-react'
import { CopyEmail } from '@/components/lab/copy-email'
import { profile, socials } from '@/content/lab'
import {
  extras,
  packages,
  processSteps,
  rateIntro,
  reasons,
  scopeNote,
  securityChecks,
  services,
  techGroups,
  type RatePackage,
} from '@/content/rates'
import { PackStack } from './pack-stack'
import { Price } from './price'

function Head({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <header className="r-head" data-reveal>
      <h2 id={id} className="l-title r-title">
        {title}
      </h2>
      {lead && <p className="l-lead r-lead">{lead}</p>}
    </header>
  )
}

/* ---- pricing ------------------------------------------------------------- */

function PackageCard({ p }: { p: RatePackage }) {
  return (
    <article
      className="r-pack"
      data-tone={p.tone}
      data-featured={p.featured ? '' : undefined}
      aria-labelledby={`${p.id}-name`}
    >
      <div className="r-pack-who">
        {p.featured && <p className="r-flag">Featured</p>}
        <h3 id={`${p.id}-name`} className="r-pack-name">
          {p.name}
        </h3>
        <p className="r-pack-for">{p.audience}</p>
      </div>
      <p className="r-pack-price">
        <span className="l-sr">Starting at </span>
        <Price amount={p.from} />
      </p>
      <div className="r-pack-what">
        <ul className="r-includes" aria-label={`Included in ${p.name}`}>
          {p.includes.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <a
          href={p.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={p.featured ? 'l-btn l-btn-solid' : 'l-btn'}
        >
          <MessageCircle aria-hidden="true" size={17} strokeWidth={2} />
          Discuss on WhatsApp
          <span className="l-sr">: {p.name} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}

/**
 * Four full-width cards rather than a comparison table: the price is the
 * headline, and each package reads as its own offer. They pile up on scroll
 * (PackStack). The `#starter`-style targets are separate elements because a
 * pinned card no longer sits where the page laid it out.
 */
export function Pricing() {
  return (
    <section id="pricing" className="l-wrap r-sec" aria-labelledby="pricing-title">
      <Head
        id="pricing-title"
        title="Pricing"
        lead="Four starting points, in Indian rupees. Pick the closest one and we’ll shape it around your project."
      />
      <PackStack>
        {packages.map((p, i) => (
          <Fragment key={p.id}>
            <span id={p.id} className="r-stack-at" aria-hidden="true" />
            <div className="r-stack" style={{ '--i': i } as React.CSSProperties}>
              <PackageCard p={p} />
            </div>
          </Fragment>
        ))}
      </PackStack>
      <p className="r-scope" data-reveal>
        {scopeNote}
      </p>
    </section>
  )
}

/* ---- security ------------------------------------------------------------ */

const checkIcons: Record<string, LucideIcon> = {
  access: KeyRound,
  input: TextCursorInput,
  api: Server,
  headers: FileLock,
  errors: AlertTriangle,
}

/** The one dark surface on the page: what is checked, in order, then launch. */
export function Security() {
  return (
    <section id="security" className="l-wrap r-sec" aria-labelledby="security-title">
      <div className="r-secure">
        <header className="r-secure-head" data-reveal>
          <h2 id="security-title" className="l-title r-title">
            Secure first. Then online.
          </h2>
          <p className="r-secure-lead">
            Security isn’t a fix for later. These are checked on your project before it has a public address.
          </p>
          <Link href="/projects/rush" className="l-btn">
            See it in RUSH
            <ArrowRight aria-hidden="true" size={16} strokeWidth={2.25} />
          </Link>
        </header>
        <ol className="r-checks">
          {securityChecks.map((c) => {
            const Icon = checkIcons[c.id] ?? ShieldCheck
            return (
              <li key={c.id} data-reveal>
                <span className="r-check-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.body}</p>
                </div>
              </li>
            )
          })}
          <li className="r-check-live" data-reveal>
            <span className="r-check-icon" aria-hidden="true">
              <Globe size={20} strokeWidth={2} />
            </span>
            <div>
              <h3>Then it goes online</h3>
            </div>
          </li>
        </ol>
      </div>
    </section>
  )
}

/* ---- services ------------------------------------------------------------ */

export function Services() {
  return (
    <section id="services" className="l-wrap r-sec r-split" aria-labelledby="services-title">
      <Head
        id="services-title"
        title="What I build"
        lead="Frontend-focused, full-stack when the project needs it."
      />
      <ul className="r-services">
        {services.map((s) => (
          <li key={s.name} data-reveal>
            <div className="r-service" data-tone={s.tone}>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---- technology ---------------------------------------------------------- */

export function Stack() {
  return (
    <section id="stack" className="l-wrap r-sec r-split" aria-labelledby="stack-title">
      <Head
        id="stack-title"
        title="Tech stack"
        lead="Custom code where it pays off, a platform where that suits you better."
      />
      <dl className="r-tech">
        {techGroups.map((g) => (
          <div key={g.name} data-reveal>
            <dt>{g.name}</dt>
            <dd>
              <ul>
                {g.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* ---- additional services ------------------------------------------------- */

export function Extras() {
  return (
    <section id="extras" className="l-wrap r-sec r-split" aria-labelledby="extras-title">
      <Head
        id="extras-title"
        title="Additional services"
        lead="For smaller jobs, existing sites and ongoing care."
      />
      <dl className="r-extras" data-reveal>
        {extras.map((x) => (
          <div key={x.name}>
            <dt>{x.name}</dt>
            <dd>
              <Price amount={x.amount} suffix={x.suffix === '+' ? '+' : ''} />
              {x.suffix !== '+' && <small>{x.suffix}</small>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* ---- process ------------------------------------------------------------- */

export function Process() {
  return (
    <section id="process" className="l-wrap r-sec" aria-labelledby="process-title">
      <Head id="process-title" title="How a project runs" />
      <ol className="r-process" data-reveal>
        {processSteps.map((s, i) => (
          <li key={s.name}>
            <span className="r-step" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ---- why ----------------------------------------------------------------- */

export function Why() {
  return (
    <section id="why" className="l-wrap r-sec r-split" aria-labelledby="why-title">
      <Head id="why-title" title="Why work with me" />
      <ul className="r-why">
        {reasons.map((r) => (
          <li key={r.name} data-reveal>
            <h3>{r.name}</h3>
            <p>{r.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---- contact ------------------------------------------------------------- */

export function RateContact() {
  return (
    <section id="contact" className="l-wrap r-sec" aria-labelledby="contact-title">
      <div className="r-contact" data-reveal>
        <h2 id="contact-title" className="l-display r-contact-title">
          Let’s build something great together.
        </h2>
        <a href={`mailto:${profile.email}`} className="r-mail">
          {profile.email}
        </a>
        <div className="r-contact-acts">
          <a
            href={rateIntro.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="l-btn l-btn-solid"
          >
            <MessageCircle aria-hidden="true" size={17} strokeWidth={2} />
            Chat on WhatsApp
            <span className="l-sr"> (opens in a new tab)</span>
          </a>
          <a href={`mailto:${profile.email}`} className="l-btn">
            <Mail aria-hidden="true" size={17} strokeWidth={2} />
            Send an email
          </a>
          <CopyEmail email={profile.email} />
        </div>
        <ul className="r-contact-links">
          <li>
            <Link href="/">
              <Globe aria-hidden="true" size={16} strokeWidth={2} />
              werahul.site
            </Link>
          </li>
          {socials
            .filter((s) => s.href.startsWith('http'))
            .map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  <s.icon aria-hidden="true" size={16} strokeWidth={2} />
                  {s.label}
                  <span className="l-sr"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
