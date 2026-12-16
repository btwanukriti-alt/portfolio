import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '@/data/projects'
import type { Brand } from '@/data/galleries'
import type { StoryImage } from '@/data/collegeErpStory'
import { ALZ as SSH } from '@/data/alzyonStory'
import SiteHeader from '../SiteHeader'
import Contact from '../Contact'
import { Reveal, SplitReveal } from '../Reveal'
import Interaction, { type Act } from './Interaction'
import ShowcaseVideo from '../ShowcaseVideo'
import ErpSideNav from '../college/ErpSideNav'

// Long-form Alzyon case study, on the same layout as the CLIhub and College ERP ones: a title hero with the
// idea-to-comparison flow, a context block and users, the key decisions, the final design piece by piece on
// tinted backdrops (interactions play with a cursor), and a reflection. Copy is in alzyonStory.ts.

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
const BACKDROP = 'rounded-[clamp(14px,1.6vw,22px)] bg-[linear-gradient(160deg,var(--c-accent),var(--c-deep))] p-[clamp(10px,2.6vw,36px)]'

const NAV: [string, string][] = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ['approach', 'Approach'],
  ['final', 'Final design'],
]

// A final screen on a tinted brand backdrop. With a play script it shows one real task on the actual
// screens: typed input, enabled buttons, steps lighting up, the answer filling in, with a caption.
function Stage({ image, play, label }: { image: StoryImage; play?: Act[]; label?: string }) {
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
      <figcaption className={CAP}>Sample data.</figcaption>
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

const ROLE_TINTS = ['#E6DEFF', '#CFE0FF', '#CDEFD9']

export default function AlzyonStory({ project, brand }: { project: Project; brand: Brand }) {
  const vars = {
    '--c-accent': brand.accent,
    '--c-deep': brand.deep,
    '--c-soft': brand.soft,
    '--c-tint': brand.tint,
    '--c-pop': brand.pop,
  } as CSSProperties
  const fact = (k: string) => SSH.facts.find(([t]) => t === k)?.[1] ?? ''

  return (
    <div className="min-h-screen overflow-x-clip bg-paper" style={vars}>
      <SiteHeader />

      {/* ---------- Hero: title on the page, then the existing intro video (to be reworked later) ---------- */}
      <header className="px-[var(--gutter)] pt-[clamp(132px,18vh,180px)] text-center">
        <Reveal as="p" className={`${KICK} text-muted`}>
          <Text>{SSH.chip}</Text>
        </Reveal>
        <SplitReveal as="h1" className="m-0 mx-auto mt-5 max-w-[20ch] font-title text-[clamp(34px,4.6vw,64px)] leading-[1.06] font-bold tracking-[-0.035em] text-ink text-balance" text={SSH.title} />
        <Reveal as="p" className="m-0 mx-auto mt-5 max-w-[56ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] text-muted" delay={150}>
          {SSH.lede}
        </Reveal>
      </header>
      <Reveal
        className="relative isolate mx-auto mt-[clamp(40px,7vh,72px)] aspect-video w-full overflow-hidden bg-[var(--c-tint)] portrait:aspect-[9/16] portrait:w-[min(100vw,48.375svh)]"
        delay={200}
      >
        <ShowcaseVideo className="pointer-events-none absolute inset-0 h-full w-full border-0" slug="jaadu" title={`${project.title} showcase`} />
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

          {/* ---------- First, a little context ---------- */}
          <Section id="overview">
            <h2 className={H2}>First, a little context</h2>

            <h3 className={`${H3} mt-10`}>About the product</h3>
            <p className={`${BODY} mt-3`}>
              <Text>{`${SSH.client} ${SSH.priorities}`}</Text>
            </p>

            <h3 className={`${H3} mt-8`}>My role</h3>
            <p className={`${BODY} mt-3`}>
              <Text>{fact('Role')}</Text>
            </p>

            <dl className="m-0 mt-8 grid gap-x-8 gap-y-5 border-y border-line py-6 min-[560px]:grid-cols-2 min-[901px]:grid-cols-4">
              {(['Scope', 'Timeline', 'Platform', 'Status'] as const).map((k) => (
                <div key={k}>
                  <dt className={`${KICK} text-muted`}>{k}</dt>
                  <dd className="m-0 mt-2 text-[15px] leading-[1.5] font-medium text-ink">
                    <Text>{fact(k)}</Text>
                  </dd>
                </div>
              ))}
            </dl>

          </Section>

          {/* ---------- Problem ---------- */}
          <Section id="problem">
            <h2 className={H2}>{SSH.oldTitle}</h2>
            <p className={`${BODY} mt-6`}>{SSH.oldIntro}</p>

            <h3 className={`${H3} mt-12`}>{SSH.usersTitle}</h3>
            <p className={`${BODY} mt-3`}>{SSH.users}</p>
            <ul className="m-0 mt-8 grid list-none gap-6 p-0 min-[701px]:grid-cols-3">
              {SSH.roles.map((r, i) => (
                <Reveal as="li" key={r.name} className="text-center">
                  <span
                    aria-hidden="true"
                    className="mx-auto grid size-[clamp(72px,7vw,96px)] place-items-center rounded-full text-ink"
                    style={{ background: ROLE_TINTS[i % ROLE_TINTS.length] }}
                  >
                    <svg viewBox="0 0 24 24" className="size-[42%]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                    </svg>
                  </span>
                  <p className="m-0 mt-4 text-[17px] leading-[1.3] font-semibold text-ink">{r.name}</p>
                  <p className="m-0 mt-1 text-[13px] leading-[1.4] font-medium text-[var(--c-accent)]">Sees: {r.sees}</p>
                  <p className="m-0 mt-2 text-[15px] leading-[1.5] text-muted">{r.need}</p>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-14 grid items-start gap-5 min-[701px]:grid-cols-[auto_1fr]">
              <span aria-hidden="true" className="hidden size-16 place-items-center rounded-full bg-[var(--c-accent)] text-[26px] text-white min-[701px]:grid">
                ◎
              </span>
              <div className="rounded-[20px] border border-line bg-[#F6F7F9] p-[clamp(20px,2.4vw,32px)]">
                <p className={`${KICK} text-[var(--c-accent)]`}>Core problem statement</p>
                <p className="m-0 mt-4 font-title text-[clamp(20px,2vw,26px)] leading-[1.35] font-semibold tracking-[-0.015em] text-ink">“{SSH.statement}”</p>
                <p className="m-0 mt-3 text-[13px] leading-[1.4] text-muted">{SSH.statementSource}</p>
              </div>
            </Reveal>

            <h3 className={`${H3} mt-14`}>{SSH.problemsTitle}</h3>
            <ol className="m-0 mt-8 grid list-none gap-4 p-0 min-[701px]:grid-cols-2">
              {SSH.problems.map((p, i) => (
                <Reveal as="li" key={p.title} className="rounded-[18px] bg-[linear-gradient(160deg,#3B3B40,#1C1C20)] p-[clamp(20px,2.4vw,28px)] text-white">
                  <span className="font-title text-[15px] font-bold text-white/50 tabular-nums">0{i + 1}</span>
                  <p className="m-0 mt-3 font-title text-[19px] leading-[1.3] font-semibold tracking-[-0.01em]">{p.title}</p>
                  <p className="m-0 mt-2 text-[15px] leading-[1.6] text-white/70">{p.text}</p>
                </Reveal>
              ))}
            </ol>
          </Section>

          {/* ---------- Approach: key decisions and the click-through ---------- */}
          <Section id="approach">
            <h2 className={H2}>{SSH.decisionsTitle}</h2>
            <p className={`${BODY} mt-4 max-w-[640px]`}>Four choices shaped the product. Each one starts from a problem traders had.</p>
            <ol className="m-0 mt-12 grid list-none gap-[clamp(56px,8vh,96px)] p-0">
              {SSH.decisions.map((d, i) => (
                <Reveal as="li" key={d.title}>
                  <div>
                    <span className="font-title text-[15px] font-bold text-[var(--c-accent)] tabular-nums">0{i + 1}</span>
                    <h3 className={`${H3} mt-2`}>{d.title}</h3>
                    <dl className="m-0 mt-5 grid gap-x-10 gap-y-5 min-[760px]:grid-cols-2">
                      {(
                        [
                          ['Problem', d.problem],
                          ['What I did', d.did],
                          ['Why', d.why],
                          ['Trade-off', d.trade],
                        ] as const
                      ).map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-[14px] leading-[1.4] font-semibold text-ink">{k}</dt>
                          <dd className="m-0 mt-1 text-[16px] leading-[1.6] text-[#3B3B40]">
                            <Text>{v}</Text>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <figure className={`m-0 mt-7 ${BACKDROP}`}>
                    <img
                      className="block h-auto w-full rounded-[clamp(8px,1vw,12px)] shadow-[0_20px_60px_rgba(4,10,30,0.35)]"
                      src={d.image.src}
                      alt={d.image.alt}
                      width={d.image.width}
                      height={d.image.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                </Reveal>
              ))}
            </ol>
          </Section>

          {/* ---------- Final design ---------- */}
          <Section id="final">
            <h2 className={H2}>{SSH.finalTitle}</h2>
            <ol className="m-0 mt-10 grid list-none gap-[clamp(64px,10vh,112px)] p-0">
              {SSH.pieces.map((p, i) => (
                <li key={p.title}>
                  <h3 className={H3}>
                    {i + 1}. {p.title}
                  </h3>
                  <ul className="m-0 mt-5 grid gap-4 pl-5 marker:text-[#B8BCC6]">
                    {'problem' in p && p.problem && (
                      <li>
                        <p className="m-0 text-[15px] leading-[1.4] font-semibold text-ink">Problem identified</p>
                        <p className="m-0 mt-1 text-[16px] leading-[1.6] text-[#3B3B40]">{p.problem}</p>
                      </li>
                    )}
                    <li>
                      <p className="m-0 text-[15px] leading-[1.4] font-semibold text-ink">What I did</p>
                      <p className="m-0 mt-1 text-[16px] leading-[1.6] text-[#3B3B40]">{p.text}</p>
                    </li>
                  </ul>
                  <div className="mt-7">
                    <Stage image={p.image} play={'play' in p ? p.play : undefined} label={p.text} />
                  </div>
                  {'extra' in p && p.extra && (
                    <div className="mt-6 grid gap-6 min-[701px]:grid-cols-2">
                      {p.extra.map((x) => (
                        <Stage key={x.src} image={x} />
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </Section>

          {/* ---------- Reflection ---------- */}
          <Section>
            <h2 className={H2}>What I would do differently</h2>
            <ul className="m-0 mt-6 grid gap-3 pl-5">
              <li className={BODY}>
                <Text>{SSH.differently}</Text>
              </li>
            </ul>
          </Section>

          {/* ---------- Sources ---------- */}
          <Section className="mt-14 border-t border-line !pt-10">
            <h2 className={H3}>{SSH.sourcesTitle}</h2>
            <ul className="m-0 mt-4 grid gap-2 pl-5">
              {SSH.sources.map((x) => (
                <li key={x} className="text-[15px] leading-[1.55] text-muted">
                  <Text>{x}</Text>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </main>

      <Contact current={project.slug} />
    </div>
  )
}
