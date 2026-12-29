// Project data shared by the work cards and the case-study pages (in this order: College ERP, Pulsefit, Jaadu,
// SSH Client, Zync). Images live in public/; case-study content is in src/data/stories.ts.

export type Project = {
  slug: string
  // title: the case-study page; name: the work card, two or three words on what the software is.
  title: string
  name: string
  description: string
  role: string
  timeline: string
  problem: string
  card: string
  hero: string
  // Looping animated showcase (public/showcase/, the Claude showcase artifacts): the work card's
  // video and the case-study hero. The bundled players go chromeless with ?embed; the fitness
  // one is wrapped by scripts/build-showcases.mjs. All play/pause on postMessage. Browsers cache
  // these files for a day (next.config.ts), so bump v= when one changes. Falls back to the
  // card / hero stills.
  showcase?: string
  // The showcase's background colour: a collapsed work card is a solid strip of it.
  color: string
}

const caseStudyImage = (slug: string) => `/case-studies/${slug}/hero.jpg`
// The project's still everywhere it's shown small (the More work cards, link previews): the opening
// frame of its work-card video, as on the homepage (rendered by showcase-video/).
export const posterOf = (slug: string) => `/showcase/posters/${slug}-land.jpg`
// Bump when the videos or stills in public/showcase/ are re-rendered (they're cached for a day).
export const SHOWCASE_VERSION = 6

// Figma sources: Fitness Tracker -> "Zync — Case Study", BOSCH card (Pulsefit screens) ->
// "Pulsefit — Case Study", SSH client -> "SSH client — Case Study", College Management ->
// "The Solution" (problem/solution pairs). Jaadu 2.0 has no presentation yet.
export const PROJECTS: Project[] = [
  {
    slug: 'college-erp',
    title: 'College Group ERP',
    name: 'College Group ERP',
    description:
      "An ERP that shows the finance, staff and settlement data of a college group in one place.",
    role: 'Sole Designer',
    timeline: '3 months',
    problem:
      "Finance heads could not see which college was behind on fees. I designed one dashboard for all the colleges.",
    card: posterOf('college-erp'),
    hero: '/case-studies/college-erp/hero-v2.jpg',
    showcase: '/showcase/college-erp.html?embed&v=6',
    color: '#FFE4D3',
  },
  {
    slug: 'gym-crm',
    title: 'Gym Management CRM',
    name: 'Gym Management CRM',
    description:
      "A CRM that helps gyms manage leads, members and follow-ups.",
    role: 'Sole Designer',
    timeline: '3 months',
    problem:
      "Gym staff wrote leads on paper, and some leads got lost. I designed a CRM that helps staff follow up with every lead.",
    card: posterOf('gym-crm'),
    hero: caseStudyImage('gym-crm'),
    showcase: '/showcase/gym-crm.html?embed&v=3',
    color: '#DCCFFF',
  },
  {
    slug: 'jaadu',
    title: 'Alzyon',
    name: 'AI Trading Terminal',
    description:
      "A trading terminal where crypto traders can test their ideas with AI.",
    role: 'Sole Designer',
    timeline: '2 months',
    problem:
      "Traders had a lot of data, but testing an idea took time. I designed Quant Lab, where traders can test ideas with AI.",
    card: posterOf('jaadu'),
    hero: caseStudyImage('jaadu'),
    showcase: '/showcase/jaadu.html?embed&v=5',
    color: '#CFDDFF',
  },
  {
    slug: 'ssh-client',
    title: 'SSH Client',
    name: 'SSH Client',
    description:
      "An app to connect to servers, manage files and check stats.",
    role: 'Sole Designer',
    timeline: '3 months',
    problem:
      "Users needed different tools to run commands, move files and check servers. I designed one SSH client for all three.",
    card: posterOf('ssh-client'),
    hero: caseStudyImage('ssh-client'),
    showcase: '/showcase/ssh-client.html?embed&v=10',
    color: '#D3F0F5',
  },
  {
    slug: 'zync',
    title: 'Zync',
    name: 'Gym Member App',
    description:
      "A mobile app for gym members to book classes, follow workouts and track health.",
    role: 'Sole Designer',
    timeline: '2 months',
    problem:
      "Gym members used different tools for classes, workouts and health tracking. I designed one app for all three.",
    card: posterOf('zync'),
    hero: caseStudyImage('zync'),
    showcase: '/showcase/zync.html?v=5',
    color: '#FFE8EE',
  },
]

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)

export const caseStudyHref = (slug: string) => `/work/${slug}`
