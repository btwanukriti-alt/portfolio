import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '@/data/projects'
import type { Brand } from '@/data/galleries'
import type { StoryImage } from '@/data/collegeErpStory'
import { PULSEFIT as PF } from '@/data/pulsefitStory'
import SiteHeader from '../SiteHeader'
import Contact from '../Contact'
import ShowcaseVideo from '../ShowcaseVideo'
import { Reveal, SplitReveal } from '../Reveal'
import { FlowShot, type FlowStep } from '../college/ScreenMotion'
import ScrollFrame, { type Pins } from './ScrollFrame'
import ErpSideNav from '../college/ErpSideNav'
import { AllWork, BACKDROP, BODY, CAP, Crop, FeatureHead, H2, H3, KICK, Made, MoreScreens, Needs, type Rect } from '../story/StoryParts'

// Long-form Pulsefit (gym CRM) case study: what it is, what it has to keep track of, then one section
// for each feature on the real screens, and the website. Copy is in pulsefitStory.ts.

const NAV: [string, string][] = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ...PF.features.map((f): [string, string] => [f.id, f.name]),
  ['website', PF.website.name],
]

type Motion =
  | { kind: 'scroll'; pins?: Pins }
  | { kind: 'flow'; label: string; steps: FlowStep[] }
  | { kind: 'crop'; image: StoryImage; rect: Rect }

// A screen on the brand backdrop: a window the viewer scrolls, a click flow, or one part shown large.
function Stage({ image, motion, caption = 'Sample data.' }: { image: StoryImage | null; motion: Motion; caption?: string }) {
  return (
    <Reveal as="figure" className="m-0">
      <div className={BACKDROP}>
        {motion.kind === 'scroll' && image && <ScrollFrame image={image} pins={motion.pins} />}
        {motion.kind === 'flow' && <FlowShot steps={motion.steps} label={motion.label} />}
        {motion.kind === 'crop' && (
          <div className="overflow-hidden rounded-[clamp(8px,1vw,14px)] shadow-[0_20px_60px_rgba(4,10,30,0.35)]">
            <Crop image={motion.image} rect={motion.rect} />
          </div>
        )}
      </div>
      <figcaption className={CAP}>{motion.kind === 'scroll' ? 'Scroll to see the full screen. Sample data.' : motion.kind === 'flow' ? `${motion.label} Sample data.` : caption}</figcaption>
    </Reveal>
  )
}

function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-[110px] pt-[clamp(72px,11vh,128px)] ${className}`}>
      {children}
    </section>
  )
}

export default function PulsefitStory({ project, brand }: { project: Project; brand: Brand }) {
  const vars = {
    '--c-accent': brand.accent,
    '--c-deep': brand.deep,
    '--c-soft': brand.soft,
    '--c-tint': brand.tint,
    '--c-pop': brand.pop,
  } as CSSProperties

  return (
    <div className="min-h-screen overflow-x-clip bg-paper" style={vars}>
      <SiteHeader />

      {/* ---------- Hero: title on the page, then the intro video from the work card ---------- */}
      <header className="px-[var(--gutter)] pt-[104px] min-[1200px]:pt-[clamp(132px,18vh,180px)] text-center">
        <AllWork />
        <Reveal as="p" className={`${KICK} text-muted`}>
          {PF.chip}
        </Reveal>
        <SplitReveal as="h1" className="m-0 mx-auto mt-5 max-w-[19ch] font-title text-[clamp(34px,4.6vw,64px)] leading-[1.06] font-bold tracking-[-0.035em] text-ink text-balance" text={PF.title} />
        <Reveal as="p" className="m-0 mx-auto mt-5 max-w-[56ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] text-muted" delay={150}>
          {PF.lede}
        </Reveal>
      </header>
      {/* For now the hero shows the existing intro video (older screens). Anu will replace it later. */}
      {project.showcase && (
        <Reveal
          className="relative isolate mx-auto mt-[clamp(40px,7vh,72px)] aspect-video w-full overflow-hidden bg-[var(--c-tint)] portrait:aspect-[9/16] portrait:w-[min(100vw,48.375svh)]"
          delay={200}
        >
          <ShowcaseVideo className="pointer-events-none absolute inset-0 h-full w-full border-0" slug={project.slug} title={`${project.title} showcase`} />
        </Reveal>
      )}

      <main className="mx-auto grid max-w-[1200px] px-[var(--gutter)] pb-[clamp(80px,12vh,140px)] min-[1200px]:grid-cols-[170px_minmax(0,1fr)] min-[1200px]:gap-x-10">
        <aside className="hidden pt-[clamp(72px,11vh,128px)] min-[1200px]:block">
          <div className="sticky top-[110px]">
            <Link
              href="/#work"
              className="mb-10 inline-flex rounded-full bg-ink px-5 py-2.5 text-[14px] leading-none font-semibold text-paper no-underline transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              ← All work
            </Link>
            <ErpSideNav items={NAV} />
          </div>
        </aside>

        <div className="mx-auto w-full max-w-[860px] min-w-0">
          <Section id="overview">
            <h2 className={H2}>{PF.aboutTitle}</h2>
            <p className={`${BODY} mt-5`}>{PF.about}</p>
            <h3 className={`${H3} mt-10`}>{PF.madeTitle}</h3>
            <Made items={PF.made} />
          </Section>

          <Section id="problem">
            <h2 className={H2}>{PF.problemTitle}</h2>
            <p className={`${BODY} mt-5`}>{PF.problemIntro}</p>
            <Needs items={PF.needs} />
          </Section>

          {PF.features.map((f) => (
            <Section key={f.id} id={f.id}>
              <FeatureHead name={f.name} title={f.title} text={f.text} />
              <div className="mt-8">
                <Stage image={f.image} motion={f.motion} />
              </div>
              {f.detail && (
                <div className="mt-14">
                  <h3 className={H3}>{f.detail.title}</h3>
                  <p className={`${BODY} mt-2`}>{f.detail.text}</p>
                  <div className="mt-7">
                    <Stage image={f.detail.image} motion={f.detail.motion} />
                  </div>
                </div>
              )}
            </Section>
          ))}

          <MoreScreens title={PF.moreTitle} items={PF.more} />

          <Section id="website">
            <FeatureHead name={PF.website.name} title={PF.website.title} text={PF.website.text} />
            <div className="mt-8">
              <Stage image={null} motion={PF.website.motion} caption="The top of the website's home page." />
            </div>
          </Section>
        </div>
      </main>

      <Contact current={project.slug} />
    </div>
  )
}
