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
// "The Solution" (problem/solution pairs). Alzyon has no presentation yet.
export const PROJECTS: Project[] = [
  {
    slug: 'college-erp',
    title: 'College Group ERP',
    name: 'College Group ERP',
    description:
      'Finance, staff and settlements for a group of colleges, redesigned around what needs attention.',
    role: 'Sole Designer',
    timeline: '3 months',
    problem:
      'Finance heads could see totals but not where the shortfall was. I redesigned the ERP so they can trace it from the group down to a single batch.',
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
      'Gym management made easy: leads, members, payments and staff in one place.',
    role: 'Sole Designer',
    timeline: '3 months',
    problem:
      'Leads, members, plans and repairs all need follow-up. I designed a CRM where every alert carries its own action.',
    card: posterOf('gym-crm'),
    hero: caseStudyImage('gym-crm'),
    showcase: '/showcase/gym-crm.html?embed&v=3',
    color: '#DCCFFF',
  },
  {
    slug: 'alzyon',
    title: 'Alzyon',
    name: 'AI Trading Platform',
    description:
      'An AI platform where crypto traders research, test and compare strategies.',
    role: 'Sole Designer',
    timeline: '2 months',
    problem:
      'Crypto traders read the market, set alerts and test ideas in one place. I designed the terminal and alerts, and gave its strategy lab a new interface.',
    card: posterOf('alzyon'),
    hero: caseStudyImage('jaadu'),
    showcase: '/showcase/jaadu.html?embed&v=5',
    color: '#CFDDFF',
  },
  {
    slug: 'ssh-client',
    title: 'SSH Client',
    name: 'SSH Client',
    description:
      'An SSH client that brings terminal, files and monitoring to every host.',
    role: 'Sole Designer',
    timeline: '3 months',
    problem:
      'Engineers switched tools to run commands, move files and monitor servers. I designed one client that gives all three equal weight.',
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
      'Your gym and your health in one app: classes, workouts, food, water and sleep.',
    role: 'Sole Designer',
    timeline: '2 months',
    problem:
      'Check-in, classes and workouts cover the gym visit. I proposed adding food, water and sleep tracking, so members need one app instead of two.',
    card: posterOf('zync'),
    hero: caseStudyImage('zync'),
    showcase: '/showcase/zync.html?v=5',
    color: '#FFE8EE',
  },
]

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)

export const caseStudyHref = (slug: string) => `/work/${slug}`
