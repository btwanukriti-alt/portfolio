import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '@/data/projects'
import type { Brand } from '@/data/galleries'
import type { StoryImage } from '@/data/collegeErpStory'
import { PULSEFIT as ERP } from '@/data/pulsefitStory'
import SiteHeader from '../SiteHeader'
import Contact from '../Contact'
import ShowcaseVideo from '../ShowcaseVideo'
import { Reveal, SplitReveal } from '../Reveal'
import { FlowShot, type FlowStep } from '../college/ScreenMotion'
import ScrollFrame, { type Pins } from './ScrollFrame'
import ErpSideNav from '../college/ErpSideNav'
import { Decisions, MoreScreens, Roles } from '../story/StoryParts'

// Long-form Pulsefit (gym CRM) case study, built on the College ERP layout: a hero with the intro
// video, a "little context" block with outcome cards, the problem through role cards and numbered
// problems, key decisions, iterations marked ❌ against Anu's first MVP frames, the final design
// piece by piece with scrolling windows and click flows, a dark impact panel with comparisons from
// the designs only, and a reflection. Copy is in pulsefitStory.ts.

// [[...]] in the copy is a gap for Anu: shown as a marked placeholder until she fills it in.
function Text({ children }: { children: string }) {
  const parts = children.split(/(\[\[.*?\]\])/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('[[') ? (
          <mark key={i} className="rounded-[6px] bg-[#FFF4D6] px-1.5 py-0.5 text-[0.92em] text-[#8A5A00] outline-1 outline-offset-0 outline-dashed outline-[#E0B54A] [box-decoration-break:clone]">
            {p.slice(2, -2)}
          </mark>
        ) : (
          p
        ),
      )}
    </>
  )
}

const H2 = 'm-0 font-title text-[clamp(28px,3vw,42px)] leading-[1.1] font-bold tracking-[-0.03em] text-ink text-balance'
const H3 = 'm-0 font-title text-[clamp(19px,1.5vw,22px)] leading-[1.3] font-semibold tracking-[-0.015em] text-ink'
const BODY = 'm-0 text-[clamp(16px,1.15vw,18px)] leading-[1.65] text-[#3B3B40]'
const KICK = 'm-0 text-[12px] leading-none font-semibold tracking-[0.12em] uppercase'
const CAP = 'm-0 mt-3 text-[14px] leading-[1.5] text-muted'

const NAV: [string, string][] = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ['approach', 'Design decisions'],
  ['iterations', 'Iterations'],
  ['final', 'Final design'],
]

function Img({ image, className = '', eager = false }: { image: StoryImage; className?: string; eager?: boolean }) {
  return (
    <img
      className={`block h-auto w-full ${className}`}
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

// A screen on a tinted brand backdrop, like a product shot.
function Stage({ image, caption }: { image: StoryImage; caption?: string }) {
  return (
    <Reveal as="figure" className="m-0">
      <div className="rounded-[clamp(14px,1.6vw,22px)] bg-[linear-gradient(160deg,var(--c-accent),var(--c-deep))] p-[clamp(10px,2.6vw,36px)]">
        <Img image={image} className="rounded-[clamp(8px,1vw,14px)] shadow-[0_20px_60px_rgba(4,10,30,0.35)]" />
      </div>
      {caption && <figcaption className={CAP}>{caption}</figcaption>}
    </Reveal>
  )
}

type PieceMotion = { kind: 'scroll'; pins?: Pins } | { kind: 'flow'; label: string; steps: FlowStep[] }

// A final screen: a window the viewer scrolls for tall screens, a cursor for an interaction.
function MotionStage({ image, motion }: { image: StoryImage; motion: PieceMotion }) {
  return (
    <Reveal as="figure" className="m-0">
      <div className="rounded-[clamp(14px,1.6vw,22px)] bg-[linear-gradient(160deg,var(--c-accent),var(--c-deep))] p-[clamp(10px,2.6vw,36px)]">
        {motion.kind === 'scroll' ? <ScrollFrame image={image} pins={motion.pins} /> : <FlowShot steps={motion.steps} label={motion.label} />}
      </div>
      <figcaption className={CAP}>{motion.kind === 'scroll' ? 'Scroll to see the full screen. Sample data.' : `${motion.label} Sample data.`}</figcaption>
    </Reveal>
  )
}

// An old screen: grey frame, slightly desaturated, labelled Before.
function Grey({ image, label = 'Before', caption }: { image: StoryImage; label?: string; caption?: ReactNode }) {
  return (
    <Reveal as="figure" className="m-0">
      <div className="rounded-[clamp(14px,1.6vw,22px)] bg-[#EDEDF0] p-[clamp(10px,2vw,28px)]">
        <span className="mb-3 inline-flex rounded-full bg-[#3B3B40] px-3 py-1.5 text-[11px] leading-none font-semibold tracking-[0.1em] text-white uppercase">{label}</span>
        <Img image={image} className="rounded-[10px] ring-1 ring-[#D9D9DE] grayscale-[0.35]" />
      </div>
      {caption && <figcaption className={CAP}>{caption}</figcaption>}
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
  const fact = (k: string) => ERP.facts.find(([t]) => t === k)?.[1] ?? ''

  return (
    <div className="min-h-screen overflow-x-clip bg-paper" style={vars}>
      <SiteHeader />

      {/* ---------- Hero: title on the page, then the intro video from the work card ---------- */}
      <header className="px-[var(--gutter)] pt-[clamp(132px,18vh,180px)] text-center">
        <Reveal as="p" className={`${KICK} text-muted`}>
          <Text>{ERP.chip}</Text>
        </Reveal>
        <SplitReveal as="h1" className="m-0 mx-auto mt-5 max-w-[19ch] font-title text-[clamp(34px,4.6vw,64px)] leading-[1.06] font-bold tracking-[-0.035em] text-ink text-balance" text={ERP.title} />
        <Reveal as="p" className="m-0 mx-auto mt-5 max-w-[56ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] text-muted" delay={150}>
          {ERP.lede}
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
          <Link
            href="/#work"
            className="mt-10 inline-block text-[15px] leading-none font-medium text-muted no-underline hover:text-ink focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent min-[1200px]:hidden"
          >
            ← All work
          </Link>

          {/* ---------- First, a little context ---------- */}
          <Section id="overview">
            <h2 className={H2}>Project overview</h2>

            <h3 className={`${H3} mt-10`}>About the product</h3>
            <p className={`${BODY} mt-3`}>
              {ERP.client} {ERP.priorities}
            </p>

            <dl className="m-0 mt-8 grid gap-x-8 gap-y-5 border-y border-line py-6 min-[560px]:grid-cols-3">
              {(['Scope', 'Platform'] as const).map((k) => (
                <div key={k}>
                  <dt className={`${KICK} text-muted`}>{k}</dt>
                  <dd className="m-0 mt-2 text-[15px] leading-[1.5] font-medium text-ink">
                    <Text>{fact(k)}</Text>
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className={`${H3} mt-10`}>Design summary</h3>
            <dl className="m-0 mt-5 grid gap-3 min-[701px]:grid-cols-3">
              {ERP.counts.map(([n, what]) => (
                <Reveal key={n} className="rounded-[16px] border border-line bg-white p-5">
                  <dt className="font-title text-[clamp(24px,2.2vw,30px)] leading-none font-bold tracking-[-0.02em] text-ink">{n}</dt>
                  <dd className="m-0 mt-3 text-[14px] leading-[1.5] text-muted">
                    <Text>{what}</Text>
                  </dd>
                </Reveal>
              ))}
            </dl>
          </Section>

          {/* ---------- Problem ---------- */}
          <Section id="problem">
            <h2 className={H2}>{ERP.oldTitle}</h2>
            <p className={`${BODY} mt-6`}>{ERP.oldIntro}</p>

            <h3 className={`${H3} mt-12`}>{ERP.usersTitle}</h3>
            <p className={`${BODY} mt-3`}>
              <Text>{ERP.users}</Text>
            </p>
            <Roles roles={ERP.roles} />

            <p className={`${BODY} mt-14`}>{ERP.statement}</p>

            <h3 className={`${H3} mt-14`}>{ERP.problemsTitle}</h3>
            <ol className="m-0 mt-8 grid list-none gap-5 p-0 min-[701px]:grid-cols-3">
              {ERP.problems.map((p, i) => (
                <Reveal as="li" key={p.title} className="rounded-[18px] border border-line bg-white p-[clamp(20px,2vw,26px)]">
                  <span className="grid size-9 place-items-center rounded-full bg-[var(--c-soft)] font-title text-[15px] font-bold text-[var(--c-accent)]">{i + 1}</span>
                  <p className="m-0 mt-5 font-title text-[19px] leading-[1.3] font-semibold tracking-[-0.01em] text-ink">{p.title}</p>
                  <p className="m-0 mt-2 text-[15px] leading-[1.6] text-muted">
                    <Text>{p.text}</Text>
                  </p>
                </Reveal>
              ))}
            </ol>
          </Section>

          {/* ---------- Approach: principles and the drill-down loop ---------- */}
          <Section id="approach">
            <h2 className={H2}>{ERP.decisionsTitle}</h2>
            <p className={`${BODY} mt-4`}>{ERP.decisionsIntro}</p>
            <Decisions items={ERP.decisions} plainTrade />
          </Section>

          {/* ---------- Iterations ---------- */}
          <Section id="iterations">
            <h2 className={H2}>{ERP.rejectedTitle}</h2>
            <p className={`${BODY} mt-6`}>
              <Text>{ERP.rejectedIntro}</Text>
            </p>
            <ul className="m-0 mt-12 grid list-none gap-14 p-0">
              {ERP.rejected.map((r) => (
                <li key={r.title}>
                  <h3 className={`${H3} flex items-start gap-3`}>
                    <span>
                      {r.title}
                    </span>
                  </h3>
                  <Reveal className="mt-4 rounded-[16px] border border-line bg-white p-5 shadow-[0_10px_30px_rgba(20,30,60,0.06)]">
                    <p className={`${KICK} text-[var(--c-accent)]`}>What I changed</p>
                    <p className="m-0 mt-3 text-[15px] leading-[1.6] text-ink">
                      <Text>{r.why}</Text>
                    </p>
                  </Reveal>
                  {r.image && (
                    <div className="mt-5">
                      <Grey image={r.image} label="Earlier version" />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Section>

          {/* ---------- Final design ---------- */}
          <Section id="final">
            <h2 className={H2}>{ERP.finalTitle}</h2>
            <p className={`${BODY} mt-6`}>{ERP.finalIntro}</p>
            <ol className="m-0 mt-10 grid list-none gap-[clamp(64px,10vh,112px)] p-0">
              {ERP.pieces.map((p, i) => (
                <li key={p.title}>
                  <h3 className={H3}>
                    {i + 1}. {p.title}
                  </h3>
                  <ul className="m-0 mt-5 grid gap-4 pl-5 marker:text-[#B8BCC6]">
                    {'problem' in p && p.problem && (
                      <li>
                        <p className="m-0 text-[15px] leading-[1.4] font-semibold text-ink">Problem</p>
                        <p className="m-0 mt-1 text-[16px] leading-[1.6] text-[#3B3B40]">{p.problem}</p>
                      </li>
                    )}
                    <li>
                      <p className="m-0 text-[15px] leading-[1.4] font-semibold text-ink">Solution</p>
                      <p className="m-0 mt-1 text-[16px] leading-[1.6] text-[#3B3B40]">
                        <Text>{p.text}</Text>
                      </p>
                    </li>
                  </ul>
                  {p.image && (
                    <div className="mt-7">
                      {'motion' in p && p.motion ? <MotionStage image={p.image} motion={p.motion} /> : <Stage image={p.image} />}
                    </div>
                  )}
                </li>
              ))}
            </ol>
            <MoreScreens title={ERP.moreTitle} items={ERP.more} />
          </Section>
        </div>
      </main>

      <Contact current={project.slug} />
    </div>
  )
}
