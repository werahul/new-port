/**
 * The freelance rate card: copy and prices for /rate-card and the band on the
 * home page. Server-only, like content/lab.ts (it reads profile.ts).
 *
 * Prices are numbers in INR and are formatted in one place, so a change here
 * reaches the page, the home page and the structured data together.
 */
import { profile } from './profile'

/** `12000` → `12,000`, grouped the Indian way. */
export const formatAmount = (amount: number) => amount.toLocaleString('en-IN')
/** `12000` → `₹12,000` */
export const formatInr = (amount: number) => `₹${formatAmount(amount)}`

/** The four pastels a surface can take. */
export type Tone = 'sage' | 'blue' | 'peach' | 'lavender'

/** A chat with Rahul, the message already written. */
export function whatsappHref(message: string) {
  return `https://wa.me/${profile.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}

export const rateIntro = {
  role: 'Freelance developer',
  statement:
    'I help startups, founders, agencies and businesses turn ideas into modern, functional, high-performance digital experiences.',
  usp: 'Security comes first: checked before anything goes online.',
  status: 'Available for freelance projects',
  /** the same figure the home page states */
  experience: `${profile.stats[0].value} years’ experience`,
  whatsapp: whatsappHref('Hi Rahul, I found your rate card and I’d like to discuss a project.'),
}

/* ---- services ------------------------------------------------------------ */

export interface Service {
  name: string
  body: string
  tone: Tone
}

export const services: Service[] = [
  {
    name: 'Business websites',
    body: 'Modern sites that explain what you do and make it easy to get in touch.',
    tone: 'sage',
  },
  {
    name: 'Landing pages',
    body: 'One focused page for a launch, a campaign or a single offer.',
    tone: 'peach',
  },
  {
    name: 'Creative websites',
    body: 'Interactive pages where motion helps tell the story.',
    tone: 'lavender',
  },
  {
    name: 'Portfolio websites',
    body: 'A considered home for your work, easy to read on any screen.',
    tone: 'blue',
  },
  {
    name: 'SaaS websites',
    body: 'Product sites that make features and pricing clear to new users.',
    tone: 'blue',
  },
  {
    name: 'Admin dashboards',
    body: 'Tables, charts and controls arranged around the work your team does.',
    tone: 'lavender',
  },
  {
    name: 'Full-stack web apps',
    body: 'Interface, API and database, built together as one product.',
    tone: 'peach',
  },
  {
    name: 'E-commerce websites',
    body: 'Storefronts with a clear path from product to checkout.',
    tone: 'sage',
  },
  {
    name: 'Shopify, WordPress & Wix',
    body: 'Stores and sites on a platform your team can edit without a developer.',
    tone: 'lavender',
  },
  {
    name: 'Native mobile apps',
    body: 'A mobile application alongside your website, or on its own.',
    tone: 'blue',
  },
]

/** From the résumé, plus the platforms Rahul named for client work. */
export const techGroups: { name: string; items: string[] }[] = [
  {
    name: 'Frontend',
    items: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Zustand', 'TanStack Query'],
  },
  { name: 'Motion & 3D', items: ['GSAP', 'Framer Motion', 'Three.js'] },
  {
    name: 'Backend & data',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'MongoDB', 'PostgreSQL', 'Firebase'],
  },
  { name: 'Platforms', items: ['Shopify', 'WordPress', 'Wix'] },
  { name: 'Mobile', items: ['Native mobile applications'] },
  { name: 'Security', items: ['JWT authentication', 'Role-based access', 'Zod validation', 'Helmet', 'Rate limiting'] },
  { name: 'Delivery', items: ['Docker', 'CI/CD', 'Vercel', 'Netlify', 'Lighthouse', 'Technical SEO'] },
]

/* ---- security ------------------------------------------------------------- */

/**
 * What is checked before launch. Each point is a practice already stated on the
 * résumé (RUSH's hardening) or on this site's Approach section.
 */
export const securityChecks = [
  {
    id: 'access',
    name: 'Sign-in and access',
    body: 'Sessions in HttpOnly cookies, hashed passwords, and roles enforced on the server.',
  },
  {
    id: 'input',
    name: 'Every input',
    body: 'Validated and sanitised on the server before it can reach the database.',
  },
  {
    id: 'api',
    name: 'APIs',
    body: 'Rate limits, and an allow-list of who may call them.',
  },
  {
    id: 'headers',
    name: 'Browser protection',
    body: 'HTTPS, hardened headers and a content security policy, as on this site.',
  },
  {
    id: 'errors',
    name: 'Errors',
    body: 'Handled in one place, so a failure never shows visitors what is inside.',
  },
]

/* ---- packages ------------------------------------------------------------ */

export interface RatePackage {
  id: string
  name: string
  from: number
  audience: string
  includes: string[]
  tone: Tone
  featured?: boolean
  whatsapp: string
}

const discuss = (name: string) =>
  whatsappHref(`Hi Rahul, I found your rate card and I’d like to discuss the ${name} package.`)

export const packages: RatePackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    from: 12000,
    audience: 'For individuals, creators and small businesses.',
    includes: [
      'Landing pages',
      'Portfolio websites',
      'Single-page websites',
      'Responsive layouts',
      'Basic SEO setup',
    ],
    tone: 'sage',
    whatsapp: discuss('Starter'),
  },
  {
    id: 'professional',
    name: 'Professional',
    from: 25000,
    audience: 'For startups and growing businesses.',
    includes: [
      'Multi-page websites',
      'React / Next.js development',
      'API integrations',
      'Modern animations',
      'SEO fundamentals',
      'Responsive optimization',
    ],
    tone: 'blue',
    whatsapp: discuss('Professional'),
  },
  {
    id: 'premium',
    name: 'Premium',
    from: 45000,
    audience: 'For established brands and businesses.',
    includes: [
      'Custom premium website development',
      'Advanced GSAP animations',
      'Interactive experiences',
      'CMS and backend integrations',
      'Performance optimization',
      'Advanced UI interactions',
    ],
    tone: 'peach',
    featured: true,
    whatsapp: discuss('Premium'),
  },
  {
    id: 'full-stack',
    name: 'Full-stack web applications',
    from: 60000,
    audience: 'For startups and SaaS businesses.',
    includes: [
      'Custom web applications',
      'Admin dashboards',
      'Authentication systems',
      'REST API integrations',
      'Database architecture and integration',
      'Custom business functionality',
    ],
    tone: 'lavender',
    whatsapp: discuss('Full-stack web application'),
  },
]

/** The cover's estimator: what someone is building → where its price starts. */
const pack = (id: string) => {
  const p = packages.find((x) => x.id === id)
  if (!p) throw new Error(`rates.ts: unknown package "${id}"`)
  return { amount: p.from, source: /applications$/.test(p.name) ? p.name : `${p.name} package`, tone: p.tone }
}
const estimate = (id: string, label: string, from: { amount: number; source: string; tone: Tone }) => ({
  id,
  label,
  ...from,
  whatsapp: whatsappHref(
    `Hi Rahul, I found your rate card. I’m planning a project (${label.toLowerCase()}) and saw it starts at ${formatInr(from.amount)}.`,
  ),
})

export const lowestPrice = Math.min(...packages.map((p) => p.from))

export const scopeNote =
  'These are starting prices. The final price depends on project scope, functionality, complexity and requirements.'

/* ---- additional services ------------------------------------------------- */

export interface Extra {
  name: string
  amount: number
  /** printed straight after the amount */
  suffix: '+' | '/month' | '/hour'
}

export const extras: Extra[] = [
  { name: 'Hourly development', amount: 500, suffix: '/hour' },
  { name: 'Website maintenance', amount: 3000, suffix: '/month' },
  { name: 'UI development', amount: 5000, suffix: '+' },
  { name: 'Website redesign', amount: 15000, suffix: '+' },
  { name: 'E-commerce websites', amount: 35000, suffix: '+' },
]

/** The estimator's other half: a service's starting price. */
const extra = (name: string, tone: Tone) => {
  const x = extras.find((e) => e.name === name)
  if (!x) throw new Error(`rates.ts: unknown service "${name}"`)
  return { amount: x.amount, source: x.name, tone }
}

export const estimates = [
  estimate('landing', 'Landing page', pack('starter')),
  estimate('business', 'Business website', pack('professional')),
  estimate('creative', 'Creative website', pack('premium')),
  estimate('app', 'Web application', pack('full-stack')),
  estimate('store', 'Online store', extra('E-commerce websites', 'peach')),
  estimate('redesign', 'Redesign', extra('Website redesign', 'blue')),
]

/* ---- process and reasons ------------------------------------------------- */

export const processSteps = [
  {
    name: 'Discovery',
    body: 'We talk through your goals, your audience and what the project has to do.',
  },
  {
    name: 'Planning',
    body: 'Scope, pages, features and price are agreed before any building starts.',
  },
  {
    name: 'Design & development',
    body: 'The interface and the code take shape together, with progress you can see.',
  },
  {
    name: 'Testing & security',
    body: 'Checked across browsers and screen sizes, for speed, and for security before anything else.',
  },
  {
    name: 'Launch',
    body: 'The finished site goes live and is handed over to you.',
  },
]

export const reasons = [
  {
    name: 'Security first',
    body: 'Checked before your project goes online, not after something goes wrong.',
  },
  {
    name: 'Modern development practices',
    body: 'Current tools, chosen because they suit your project.',
  },
  {
    name: 'Responsive first',
    body: 'Designed for the phone as carefully as for the desktop.',
  },
  {
    name: 'Focused on performance',
    body: 'Speed is considered from the first component.',
  },
  {
    name: 'Clean, maintainable code',
    body: 'Easy for the next developer to read, change and extend.',
  },
  {
    name: 'Clear communication',
    body: 'You always know what is being built and what comes next.',
  },
]
