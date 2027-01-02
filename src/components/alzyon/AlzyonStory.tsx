import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '@/data/projects'
import type { Brand } from '@/data/galleries'
import type { StoryImage } from '@/data/collegeErpStory'
import { ALZ } from '@/data/alzyonStory'
import SiteHeader from '../SiteHeader'
import Contact from '../Contact'
import { Reveal, SplitReveal } from '../Reveal'
import Interaction, { type Act } from './Interaction'
import ShowcaseVideo from '../ShowcaseVideo'
import ErpSideNav from '../college/ErpSideNav'
import { AllWork, MoreScreens } from '../story/StoryParts'

// Alzyon case study: what it is, the problem with its public evidence, then each feature playing on its real
// screens with the details that matter in it, the website and motion, and the sources. Copy is in alzyonStory.ts.

const H2 = 'm-0 font-title text-[clamp(28px,3vw,42px)] leading-[1.1] font-bold tracking-[-0.03em] text-ink text-balance'
const H3 = 'm-0 font-title text-[clamp(19px,1.5vw,22px)] leading-[1.3] font-semibold tracking-[-0.015em] text-ink'
const BODY = 'm-0 text-[clamp(16px,1.15vw,18px)] leading-[1.65] text-[#3B3B40]'
const KICK = 'm-0 text-[12px] leading-none font-semibold tracking-[0.12em] uppercase'
const CAP = 'm-0 mt-3 text-[14px] leading-[1.5] text-muted'
const BACKDROP = 'rounded-[clamp(14px,1.6vw,22px)] bg-[linear-gradient(160deg,var(--c-accent),var(--c-deep))] p-[clamp(10px,2.6vw,36px)]'

const NAV: [string, string][] = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ['features', 'Features'],
  ['beyond', 'Website and motion'],
  ['sources', 'Sources'],
]

// A final screen on a tinted brand backdrop. With a play script it shows one real task on the actual
// screens: typed input, enabled buttons, steps lighting up, the answer filling in, with a caption.
function Stage({ image, play, label, caption = 'Sample data.' }: { image: StoryImage; play?: Act[]; label?: string; caption?: string }) {
  return (
    <Reveal as="figure" className="m-0">
      <div className={BACKDROP}>
        {play ? (
          <Interaction script={play} label={label ?? image.alt} />
        ) : (
          <img
            className="block h-auto w-full rounded-[clamp(8px,1vw,14px)] shadow-[0_20px_60px_rgba(4,10,30,0.35)]"
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <figcaption className={CAP}>{caption}</figcaption>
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

// Numbered links to the sources at the end of the page.
function Cite({ n }: { n: number[] }) {
  return (
    <span className="whitespace-nowrap">
      {n.map((i) => (
        <a
          key={i}
          href={ALZ.sources[i - 1].href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Source ${i}: ${ALZ.sources[i - 1].title}`}
          className="ml-1 inline-flex min-h-6 min-w-6 items-center justify-center rounded-full bg-[var(--c-soft)] px-1.5 text-[12px] leading-none font-semibold text-[var(--c-accent)] no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {i}
        </a>
      ))}
    </span>
  )
}

export default function AlzyonStory({ project, brand }: { project: Project; brand: Brand }) {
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

      {/* ---------- Hero: title on the page, then the existing intro video (to be reworked later) ---------- */}
      <header className="px-[var(--gutter)] pt-[104px] min-[1200px]:pt-[clamp(132px,18vh,180px)] text-center">
        <AllWork />
        <Reveal as="p" className={`${KICK} text-muted`}>
          {ALZ.chip}
        </Reveal>
        <SplitReveal as="h1" className="m-0 mx-auto mt-5 max-w-[20ch] font-title text-[clamp(34px,4.6vw,64px)] leading-[1.06] font-bold tracking-[-0.035em] text-ink text-balance" text={ALZ.title} />
        <Reveal as="p" className="m-0 mx-auto mt-5 max-w-[56ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] text-muted" delay={150}>
          {ALZ.lede}
        </Reveal>
      </header>
      <Reveal
        className="relative isolate mx-auto mt-[clamp(40px,7vh,72px)] aspect-video w-full overflow-hidden bg-[var(--c-tint)] portrait:aspect-[9/16] portrait:w-[min(100vw,48.375svh)]"
        delay={200}
      >
        <ShowcaseVideo className="pointer-events-none absolute inset-0 h-full w-full border-0" slug="alzyon" title={`${project.title} showcase`} />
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
            <h2 className={H2}>{ALZ.aboutTitle}</h2>
            {ALZ.about.map((t) => (
              <p key={t} className={`${BODY} mt-5`}>{t}</p>
            ))}
            <h3 className={`${H3} mt-10`}>{ALZ.madeTitle}</h3>
            <dl className="m-0 mt-5 grid gap-x-8 gap-y-6 border-y border-line py-6 min-[560px]:grid-cols-2">
              {ALZ.made.map(([k, v]) => (
                <div key={k}>
                  <dt className={`${KICK} text-muted`}>{k}</dt>
                  <dd className="m-0 mt-2 text-[15px] leading-[1.5] font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="problem">
            <h2 className={H2}>{ALZ.problemTitle}</h2>
            <p className={`${BODY} mt-5`}>{ALZ.problemIntro}</p>
            <h3 className={`${H3} mt-12`}>{ALZ.evidenceTitle}</h3>
            <ul className="m-0 mt-5 list-none border-t border-line p-0">
              {ALZ.evidence.map((e) => (
                <Reveal as="li" key={e.title} className="grid gap-x-8 gap-y-3 border-b border-line py-7 min-[701px]:grid-cols-[190px_1fr]">
                  <p className="m-0 font-title text-[clamp(26px,2.4vw,32px)] leading-[1.1] font-bold tracking-[-0.03em] text-[var(--c-accent)]">{e.figure}</p>
                  <div>
                    <p className="m-0 font-title text-[18px] leading-[1.35] font-semibold tracking-[-0.01em] text-ink">{e.title}</p>
                    <p className="m-0 mt-1.5 text-[16px] leading-[1.6] text-[#3B3B40]">
                      {e.text}
                      <Cite n={e.n} />
                    </p>
                    <p className="m-0 mt-3 text-[15px] leading-[1.5] text-muted">
                      <span className="font-semibold text-ink">In the product: </span>
                      {e.answer}.
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </Section>

          {/* ---------- Features: each one plays, then shows the details that matter in it ---------- */}
          <Section id="features">
            <h2 className={H2}>{ALZ.featuresTitle}</h2>
            <p className={`${BODY} mt-5`}>{ALZ.featuresIntro}</p>
            <ol className="m-0 mt-12 grid list-none gap-[clamp(72px,11vh,120px)] p-0">
              {ALZ.features.map((f) => (
                <li key={f.name}>
                  <p className="m-0 text-[14px] leading-[1.4] font-semibold text-[var(--c-accent)]">{f.name}</p>
                  <h3 className="m-0 mt-2 font-title text-[clamp(22px,2vw,28px)] leading-[1.2] font-semibold tracking-[-0.02em] text-ink text-balance">{f.title}</h3>
                  <p className={`${BODY} mt-3`}>{f.text}</p>
                  <div className="mt-7">
                    <Stage image={f.image} play={f.play} label={f.text} />
                  </div>
                  {f.details.length > 0 && (
                    <ul className="m-0 mt-8 grid list-none gap-8 p-0">
                      {f.details.map((d) => (
                        <Reveal as="li" key={d.title} className="grid items-center gap-x-8 gap-y-4 min-[701px]:grid-cols-[1fr_1.25fr]">
                          <div>
                            <p className="m-0 font-title text-[17px] leading-[1.35] font-semibold tracking-[-0.01em] text-ink">{d.title}</p>
                            <p className="m-0 mt-1.5 text-[15px] leading-[1.6] text-[#3B3B40]">{d.text}</p>
                            {d.basis && (
                              <p className="m-0 mt-2.5 text-[14px] leading-[1.55] text-muted">
                                {d.basis.text}
                                <Cite n={d.basis.n} />
                              </p>
                            )}
                          </div>
                          <img className="block h-auto w-full rounded-[12px]" src={d.image.src} alt={d.image.alt} width={d.image.width} height={d.image.height} loading="lazy" decoding="async" />
                        </Reveal>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
            <MoreScreens title={ALZ.moreTitle} items={ALZ.more} />
          </Section>

          <Section id="beyond">
            <h2 className={H2}>{ALZ.beyondTitle}</h2>
            <p className={`${BODY} mt-5`}>{ALZ.beyond}</p>
            <div className="mt-8">
              <Stage image={ALZ.website} caption="The marketing website." />
            </div>
          </Section>

          <Section id="sources">
            <h2 className={H2}>{ALZ.sourcesTitle}</h2>
            <p className={`${BODY} mt-5`}>{ALZ.sourcesIntro}</p>
            <ol className="m-0 mt-8 grid list-none gap-5 p-0">
              {ALZ.sources.map((s, k) => (
                <li key={s.href} className="grid grid-cols-[28px_1fr] text-[15px] leading-[1.5]">
                  <span className="font-semibold text-[var(--c-accent)] tabular-nums">{k + 1}</span>
                  <span>
                    <a href={s.href} target="_blank" rel="noreferrer" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                      {s.title}
                    </a>
                    <span className="block text-muted">{s.by}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Section>
        </div>
      </main>

      <Contact current={project.slug} />
    </div>
  )
}
