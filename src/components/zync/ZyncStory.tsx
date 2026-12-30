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
import ErpSideNav from '../college/ErpSideNav'
import { BODY, CAP, H2, H3, KICK, Roles, Validate } from '../story/StoryParts'

// Long-form Zync case study, on the same layout as the other four: overview, problem, key decisions with the
// part of the app each one shaped, the final design and what to validate. Phones sit on the soft project
// colour, because a phone screen needs less frame than a desktop one. Copy is in zyncStory.ts.

const NAV: [string, string][] = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ['approach', 'Design decisions'],
  ['final', 'Final design'],
  ['next', 'What to validate'],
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

// One visual for each decision, in the order of ZYNC.decisions.
const DECISION_MEDIA = [
  <div key="home" className="grid items-center gap-[clamp(16px,3vw,36px)] min-[641px]:grid-cols-[1.05fr_1fr]">
    <Img image={S.home} className="mx-auto w-full max-w-[340px]" />
    <div className="grid grid-cols-2 gap-3 min-[641px]:grid-cols-1 min-[641px]:gap-5">
      <Img image={S.burned} className={CARD} />
      <Img image={S.consumed} className={CARD} />
    </div>
  </div>,
  <div key="track" className="grid grid-cols-3 gap-[clamp(6px,2vw,24px)]">
    <Img image={S.food} className="w-full" />
    <Img image={S.sleep} className="w-full" />
    <Img image={S.water} className="w-full" />
  </div>,
  <div key="class" className="mx-auto grid max-w-[560px] gap-3">
    <Img image={S.open} className={CARD} />
    <Img image={S.full} className={CARD} />
    <Img image={S.booked} className={CARD} />
  </div>,
]

const PIECE_MEDIA = [
  <Img key="gym" image={S.gym} className="mx-auto w-full max-w-[360px]" />,
  <div key="workout" className="grid items-center gap-[clamp(16px,3vw,36px)] min-[641px]:grid-cols-[1.05fr_1fr]">
    <Img image={S.workout} className="mx-auto w-full max-w-[340px]" />
    <Img image={S.list} className={CARD} />
  </div>,
  <div key="system" className="grid gap-[clamp(20px,3vw,36px)]">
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
  </div>,
]

export default function ZyncStory({ project, brand }: { project: Project; brand: Brand }) {
  const vars = { '--c-accent': brand.accent, '--c-deep': brand.deep, '--c-soft': brand.soft, '--c-tint': brand.tint, '--c-pop': brand.pop } as CSSProperties

  return (
    <div className="min-h-screen overflow-x-clip bg-paper" style={vars}>
      <SiteHeader />

      <header className="px-[var(--gutter)] pt-[clamp(132px,18vh,180px)] text-center">
        <Reveal as="p" className={`${KICK} text-muted`}>{ZYNC.chip}</Reveal>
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
          <Link
            href="/#work"
            className="mt-10 inline-block text-[15px] leading-none font-medium text-muted no-underline hover:text-ink focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent min-[1200px]:hidden"
          >
            ← All work
          </Link>

          <Section id="overview">
            <h2 className={H2}>Project overview</h2>
            <h3 className={`${H3} mt-10`}>About the product</h3>
            <p className={`${BODY} mt-3`}>{ZYNC.product}</p>
            <h3 className={`${H3} mt-8`}>My role</h3>
            <p className={`${BODY} mt-3`}>{ZYNC.role}</p>
            <dl className="m-0 mt-8 grid gap-x-8 gap-y-5 border-y border-line py-6 min-[560px]:grid-cols-3">
              {ZYNC.facts.map(([k, v]) => (
                <div key={k}>
                  <dt className={`${KICK} text-muted`}>{k}</dt>
                  <dd className="m-0 mt-2 text-[15px] leading-[1.5] font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="problem">
            <h2 className={H2}>{ZYNC.problemTitle}</h2>
            <p className={`${BODY} mt-6`}>{ZYNC.problemIntro}</p>
            <h3 className={`${H3} mt-12`}>{ZYNC.usersTitle}</h3>
            <p className={`${BODY} mt-3`}>{ZYNC.users}</p>
            <Roles roles={ZYNC.roles} />
            <Reveal className="mt-14 rounded-[20px] border border-line bg-[#F6F7F9] p-[clamp(20px,2.4vw,32px)]">
              <p className={`${KICK} text-[var(--c-accent)]`}>Design goal</p>
              <p className="m-0 mt-4 font-title text-[clamp(20px,2vw,26px)] leading-[1.35] font-semibold tracking-[-0.015em] text-ink">{ZYNC.statement}</p>
            </Reveal>
          </Section>

          <Section id="approach">
            <h2 className={H2}>{ZYNC.decisionsTitle}</h2>
            <ol className="m-0 mt-10 grid list-none gap-[clamp(56px,8vh,88px)] p-0">
              {ZYNC.decisions.map((d, i) => (
                <li key={d.title}>
                  <span className="font-title text-[15px] font-bold text-[var(--c-accent)] tabular-nums">0{i + 1}</span>
                  <h3 className={`${H3} mt-2`}>{d.title}</h3>
                  <p className={`${BODY} mt-3`}>{d.text}</p>
                  <p className="m-0 mt-3 text-[15px] leading-[1.55] text-muted">
                    <span className="font-semibold text-ink">Trade-off: </span>
                    {d.trade}
                  </p>
                  <Plate caption={d.caption}>{DECISION_MEDIA[i]}</Plate>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="final">
            <h2 className={H2}>{ZYNC.finalTitle}</h2>
            <ol className="m-0 mt-10 grid list-none gap-[clamp(64px,10vh,112px)] p-0">
              {ZYNC.pieces.map((p, i) => (
                <li key={p.title}>
                  <h3 className={H3}>
                    {i + 1}. {p.title}
                  </h3>
                  <p className={`${BODY} mt-3`}>{p.text}</p>
                  <Plate caption={i < 2 ? 'Sample data.' : undefined}>{PIECE_MEDIA[i]}</Plate>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="next">
            <h2 className={H2}>{ZYNC.validateTitle}</h2>
            <p className={`${BODY} mt-6`}>{ZYNC.validateIntro}</p>
            <Validate rows={ZYNC.validate} />
          </Section>
        </div>
      </main>

      <Contact current={project.slug} />
    </div>
  )
}
