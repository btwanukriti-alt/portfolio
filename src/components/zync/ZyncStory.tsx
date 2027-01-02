import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '@/data/projects'
import type { Brand } from '@/data/galleries'
import type { StoryImage } from '@/data/collegeErpStory'
import { ZYNC } from '@/data/zyncStory'
import SiteHeader from '../SiteHeader'
import Contact from '../Contact'
import ShowcaseVideo from '../ShowcaseVideo'
import { Reveal, SplitReveal } from '../Reveal'
import PhonePlay from './PhonePlay'
import ErpSideNav from '../college/ErpSideNav'
import { AllWork, BODY, CAP, FeatureHead, H2, H3, KICK, Made, Needs } from '../story/StoryParts'

// Long-form Zync case study, on the same layout as Pulsefit and Alzyon: what it is, the problem, then one
// section for each feature, and the brand. Phones sit on the soft project colour, because a phone screen
// needs less frame than a desktop one. Copy is in zyncStory.ts.

const NAV: [string, string][] = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ...ZYNC.features.map((f): [string, string] => [f.id, f.name]),
  ['brand', ZYNC.system.name],
]

function Img({ image, className = '' }: { image: StoryImage; className?: string }) {
  return <img className={`block h-auto ${className}`} src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-[110px] pt-[clamp(72px,11vh,128px)]">
      {children}
    </section>
  )
}

function Plate({ children, caption, className = '' }: { children: ReactNode; caption?: string; className?: string }) {
  return (
    <Reveal as="figure" className="m-0 mt-7">
      <div className={`overflow-hidden rounded-[clamp(14px,1.6vw,22px)] bg-[#E3DDF8] p-[clamp(16px,4vw,48px)] ${className}`}>{children}</div>
      {caption && <figcaption className={CAP}>{caption}</figcaption>}
    </Reveal>
  )
}

const S = ZYNC.shot
const CARD = 'w-full rounded-[clamp(14px,1.8vw,24px)]'

// The lead visual of each feature, by its id. Workouts opens with its walkthrough instead.
const MEDIA: Record<string, ReactNode> = {
  home: <div className="grid items-center gap-[clamp(16px,3vw,36px)] min-[641px]:grid-cols-[1.05fr_1fr]">
    <Img image={S.home} className="mx-auto w-full max-w-[340px]" />
    <div className="grid grid-cols-2 gap-3 min-[641px]:grid-cols-1 min-[641px]:gap-5">
      <Img image={S.burned} className={CARD} />
      <Img image={S.consumed} className={CARD} />
    </div>
  </div>,
  tracking: <div className="grid grid-cols-3 gap-[clamp(6px,2vw,24px)]">
    <Img image={S.food} className="w-full" />
    <Img image={S.sleep} className="w-full" />
    <Img image={S.water} className="w-full" />
  </div>,
  classes: <div className="mx-auto grid max-w-[560px] gap-3">
    <Img image={S.open} className={CARD} />
    <Img image={S.full} className={CARD} />
    <Img image={S.booked} className={CARD} />
  </div>,
}

const SYSTEM = (
  <div className="grid gap-[clamp(20px,3vw,36px)]">
    <div className="rounded-[clamp(14px,1.8vw,24px)] bg-[#2B1C70] p-[clamp(14px,3vw,36px)]">
      <div className="rounded-[12px] bg-white p-[clamp(8px,2vw,24px)]">
        <Img image={S.logo} className="w-full" />
      </div>
    </div>
    <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 min-[641px]:grid-cols-5">
      {ZYNC.palette.map(([hex, use]) => (
        <li key={hex}>
          <span aria-hidden="true" className="block h-16 rounded-[14px]" style={{ background: hex }} />
          <p className="m-0 mt-2.5 text-[13px] leading-[1.3] font-semibold text-ink">{hex}</p>
          <p className="m-0 mt-0.5 text-[13px] leading-[1.4] text-[#4A4560]">{use}</p>
        </li>
      ))}
    </ul>
  </div>
)

export default function ZyncStory({ project, brand }: { project: Project; brand: Brand }) {
  const vars = { '--c-accent': brand.accent, '--c-deep': brand.deep, '--c-soft': brand.soft, '--c-tint': brand.tint, '--c-pop': brand.pop } as CSSProperties

  return (
    <div className="min-h-screen overflow-x-clip bg-paper" style={vars}>
      <SiteHeader />

      <header className="px-[var(--gutter)] pt-[104px] min-[1200px]:pt-[clamp(132px,18vh,180px)] text-center">
        <AllWork />
        <Reveal as="p" className={`${KICK} text-muted`}>
          {ZYNC.chip}
        </Reveal>
        <SplitReveal as="h1" className="m-0 mx-auto mt-5 max-w-[20ch] font-title text-[clamp(34px,4.6vw,64px)] leading-[1.06] font-bold tracking-[-0.035em] text-ink text-balance" text={ZYNC.title} />
        <Reveal as="p" className="m-0 mx-auto mt-5 max-w-[56ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] text-muted" delay={150}>
          {ZYNC.lede}
        </Reveal>
      </header>
      <Reveal
        className="relative isolate mx-auto mt-[clamp(40px,7vh,72px)] aspect-video w-full overflow-hidden bg-[var(--c-tint)] portrait:aspect-[9/16] portrait:w-[min(100vw,48.375svh)]"
        delay={200}
      >
        <ShowcaseVideo className="pointer-events-none absolute inset-0 h-full w-full border-0" slug={project.slug} title={`${project.title} showcase`} />
      </Reveal>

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
            <h2 className={H2}>{ZYNC.aboutTitle}</h2>
            <p className={`${BODY} mt-5`}>{ZYNC.about}</p>
            <h3 className={`${H3} mt-10`}>{ZYNC.madeTitle}</h3>
            <Made items={ZYNC.made} />
          </Section>

          <Section id="problem">
            <h2 className={H2}>{ZYNC.problemTitle}</h2>
            <p className={`${BODY} mt-5`}>{ZYNC.problemIntro}</p>
            <Needs items={ZYNC.needs} />
          </Section>

          {ZYNC.features.map((f) => (
            <Section key={f.id} id={f.id}>
              <FeatureHead name={f.name} title={f.title} text={f.text} />
              {MEDIA[f.id] && <Plate caption={f.caption}>{MEDIA[f.id]}</Plate>}
              {f.detail && (
                <div className={f.detail.title ? 'mt-14' : ''}>
                  {f.detail.title && (
                    <>
                      <h3 className={H3}>{f.detail.title}</h3>
                      <p className={`${BODY} mt-2`}>{f.detail.text}</p>
                    </>
                  )}
                  <Plate caption="Select a step to jump to it. Sample data.">
                    <PhonePlay steps={f.detail.play} />
                  </Plate>
                </div>
              )}
            </Section>
          ))}

          <Section id="brand">
            <FeatureHead {...ZYNC.system} />
            <Plate>{SYSTEM}</Plate>
          </Section>
        </div>
      </main>

      <Contact current={project.slug} />
    </div>
  )
}
