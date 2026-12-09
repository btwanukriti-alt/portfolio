import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '@/data/projects'
import type { Brand } from '@/data/galleries'
import { ERP, type StoryImage } from '@/data/collegeErpStory'
import SiteHeader from '../SiteHeader'
import Contact from '../Contact'
import { Reveal, SplitReveal } from '../Reveal'
import { BeforeAfter, DrawerClip } from './ErpMotion'
import ErpSideNav from './ErpSideNav'

// Long-form College Group ERP case study. Structure: a colour hero with the product framed under
// it, a "little context" block with outcome cards, the problem shown through role cards, a grey
// before shot, a problem statement and four issue cards, the principles with the drill-down loop,
// iterations marked ❌, the final design piece by piece on tinted backdrops, a dark impact panel
// with counts from the designs only, and a reflection. A sticky section menu sits on the left on
// wide screens. Copy is in collegeErpStory.ts.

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
  ['approach', 'Approach'],
  ['iterations', 'Iterations'],
  ['final', 'Final design'],
  ['impact', 'Impact'],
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

const ROLE_TINTS = ['#FFE7A8', '#CFE0FF', '#CDEFD9']

export default function CollegeErpStory({ project, brand }: { project: Project; brand: Brand }) {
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

      {/* ---------- Hero: colour band, one-sentence title, the product framed under it ---------- */}
      <header className="relative">
        <div className="bg-[radial-gradient(120%_90%_at_50%_0%,var(--c-pop)_0%,var(--c-accent)_45%,var(--c-deep)_100%)] px-[var(--gutter)] pt-[clamp(132px,18vh,180px)] pb-[clamp(150px,20vw,300px)] text-center">
          <Reveal as="p" className={`${KICK} text-white/75`}>
            <Text>{ERP.chip}</Text>
          </Reveal>
          <SplitReveal as="h1" className="m-0 mx-auto mt-5 max-w-[19ch] font-title text-[clamp(34px,4.6vw,64px)] leading-[1.06] font-bold tracking-[-0.035em] text-white text-balance" text={ERP.title} />
          <Reveal as="p" className="m-0 mx-auto mt-5 max-w-[56ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] text-white/80" delay={150}>
            {ERP.lede}
          </Reveal>
        </div>
        {/* A still of the final dashboard, not the showcase video: the video still shows the older screens and
            figures, and every screen on this page must carry made-up data. */}
        <Reveal className="relative mx-auto -mt-[clamp(120px,17vw,260px)] w-[min(1120px,calc(100%-2*var(--gutter)))]" delay={200}>
          <div className="rounded-[clamp(14px,1.6vw,22px)] bg-white/15 p-[clamp(5px,0.6vw,8px)] shadow-[0_30px_80px_rgba(4,10,30,0.35)] ring-1 ring-white/30 backdrop-blur-sm">
            <Img image={ERP.compare.after} eager className="rounded-[clamp(10px,1.1vw,16px)]" />
          </div>
        </Reveal>
      </header>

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

            <h3 className={`${H3} mt-10`}>About the client</h3>
            <p className={`${BODY} mt-3`}>{ERP.oldIntro.split('. ')[0]}. {ERP.priorities}</p>

            <h3 className={`${H3} mt-8`}>Overview</h3>
            <p className={`${BODY} mt-3`}>{ERP.lede}</p>

            <div className="mt-8 grid gap-8 min-[701px]:grid-cols-2">
              <div>
                <h3 className={H3}>My role</h3>
                <p className={`${BODY} mt-3`}>
                  <Text>{fact('Role')}</Text>
                </p>
              </div>
              <div>
                <h3 className={H3}>Team</h3>
                <p className={`${BODY} mt-3`}>
                  <Text>{fact('Team')}</Text>
                </p>
              </div>
            </div>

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

            <h3 className={`${H3} mt-10`}>Outcomes, counted from the designs</h3>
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
            <ul className="m-0 mt-8 grid list-none gap-6 p-0 min-[701px]:grid-cols-3">
              {ERP.roles.map((r, i) => (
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

            <div className="mt-14">
              <Grey image={ERP.before.finance} caption={<Text>{ERP.beforeNote}</Text>} />
            </div>

            <Reveal className="mt-14 grid items-start gap-5 min-[701px]:grid-cols-[auto_1fr]">
              <span aria-hidden="true" className="hidden size-16 place-items-center rounded-full bg-[var(--c-accent)] text-[26px] text-white min-[701px]:grid">
                ◎
              </span>
              <div className="rounded-[20px] border border-line bg-[#F6F7F9] p-[clamp(20px,2.4vw,32px)]">
                <p className={`${KICK} text-[var(--c-accent)]`}>Core problem statement</p>
                <p className="m-0 mt-4 font-title text-[clamp(20px,2vw,26px)] leading-[1.35] font-semibold tracking-[-0.015em] text-ink">“{ERP.statement}”</p>
                <p className="m-0 mt-3 text-[13px] leading-[1.4] text-muted">{ERP.statementSource}</p>
              </div>
            </Reveal>

            <h3 className={`${H3} mt-14`}>{ERP.problemsTitle}</h3>
            <ol className="m-0 mt-8 grid list-none gap-x-6 gap-y-10 p-0 min-[701px]:grid-cols-2">
              {ERP.problems.map((p) => (
                <Reveal as="li" key={p.title}>
                  <div className="overflow-hidden rounded-[18px] bg-[linear-gradient(160deg,#3B3B40,#1C1C20)] px-[clamp(14px,2vw,24px)] pt-5 pb-[clamp(16px,2.4vw,28px)]">
                    <p className={`${KICK} text-center text-white/80`}>{p.label}</p>
                    <div className="mt-5">
                      <Img image={p.image} className="rounded-[8px] ring-1 ring-white/10 grayscale-[0.35]" />
                    </div>
                  </div>
                  <p className="m-0 mt-5 font-title text-[19px] leading-[1.3] font-semibold tracking-[-0.01em] text-ink">{p.title}</p>
                  <p className="m-0 mt-2 text-[15px] leading-[1.6] text-muted">{p.text}</p>
                </Reveal>
              ))}
            </ol>
          </Section>

          {/* ---------- Approach: principles and the drill-down loop ---------- */}
          <Section id="approach">
            <h2 className={H2}>{ERP.decisionsTitle}</h2>
            <Reveal as="p" className="m-0 mt-6 border-l-[3px] border-[var(--c-accent)] pl-5 font-title text-[clamp(20px,2vw,26px)] leading-[1.35] font-semibold tracking-[-0.015em] text-[var(--c-accent)]">
              {ERP.insight}
            </Reveal>
            <ol className="m-0 mt-10 grid list-none gap-10 p-0">
              {ERP.decisions.map((d, i) => (
                <li key={d.title}>
                  <div className="grid grid-cols-[3rem_1fr] gap-x-2">
                    <span className="font-title text-[15px] leading-[1.9] font-bold text-[var(--c-accent)] tabular-nums">0{i + 1}</span>
                    <div>
                      <h3 className={H3}>{d.title}</h3>
                      <p className={`${BODY} mt-3`}>
                        <Text>{d.text}</Text>
                      </p>
                      <p className="m-0 mt-3 text-[15px] leading-[1.55] text-muted">
                        <span className="font-semibold text-ink">What it trades off: </span>
                        <Text>{d.trade}</Text>
                      </p>
                    </div>
                  </div>
                  {'clip' in d && d.clip && (
                    <div className="mt-8">
                      <div className="rounded-[clamp(14px,1.6vw,22px)] bg-[linear-gradient(160deg,var(--c-accent),var(--c-deep))] p-[clamp(10px,2.6vw,36px)]">
                        <DrawerClip />
                      </div>
                      <p className={CAP}>The dashboard, then a college, then one of its programs. Every figure is sample data.</p>
                    </div>
                  )}
                </li>
              ))}
            </ol>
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
                      <span className="sr-only">Rejected: </span>
                      {r.title}
                    </span>
                    <span aria-hidden="true">❌</span>
                  </h3>
                  <Reveal className="mt-4 rounded-[16px] border border-line bg-white p-5 shadow-[0_10px_30px_rgba(20,30,60,0.06)]">
                    <p className={`${KICK} text-[var(--c-accent)]`}>Why it changed</p>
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
            <h2 className={H2}>Breaking down the final design, piece by piece</h2>

            <h3 className={`${H3} mt-10`}>{ERP.compareTitle}</h3>
            <Reveal className="mt-5">
              <BeforeAfter before={ERP.compare.before} after={ERP.compare.after} />
            </Reveal>
            <p className={CAP}>Drag across the picture or use the slider. Every figure is sample data.</p>

            <ol className="m-0 mt-[clamp(56px,8vh,96px)] grid list-none gap-[clamp(64px,10vh,112px)] p-0">
              {ERP.pieces.map((p, i) => (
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
                      <p className="m-0 mt-1 text-[16px] leading-[1.6] text-[#3B3B40]">
                        <Text>{p.text}</Text>
                      </p>
                    </li>
                  </ul>
                  {p.image && (
                    <div className="mt-7">
                      <Stage image={p.image} />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </Section>

          {/* ---------- Impact: dark panel, counts from the designs only ---------- */}
          <Section id="impact">
            <h2 className={H2}>{ERP.outcomesTitle}</h2>
            <p className={`${BODY} mt-6`}>{ERP.outcomesIntro}</p>

            <Reveal className="mt-8 overflow-hidden rounded-[22px] bg-[#14161C] text-white">
              <div className="p-[clamp(22px,3vw,40px)]">
                <p className={`${KICK} text-white/55`}>Counted from the designs</p>
                <dl className="m-0 mt-6 grid gap-6 min-[701px]:grid-cols-3 min-[701px]:gap-0 min-[701px]:divide-x min-[701px]:divide-white/15">
                  {ERP.counts.map(([n, what]) => (
                    <div key={n} className="min-[701px]:px-6 min-[701px]:first:pl-0">
                      <dt className="font-title text-[clamp(28px,2.8vw,40px)] leading-none font-bold tracking-[-0.02em]">{n}</dt>
                      <dd className="m-0 mt-3 text-[14px] leading-[1.55] text-white/65">
                        <Text>{what}</Text>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="border-t border-white/10 p-[clamp(22px,3vw,40px)]">
                <p className={`${KICK} text-white/55`}>The same tasks, old screens vs new</p>
                <ul className="m-0 mt-6 grid list-none gap-6 p-0">
                  {ERP.tasks.map((t) => (
                    <li key={t.task} className="grid gap-3 min-[801px]:grid-cols-[200px_1fr_1fr] min-[801px]:gap-6">
                      <p className="m-0 text-[16px] leading-[1.4] font-semibold">{t.task}</p>
                      <p className="m-0 text-[14px] leading-[1.55] text-white/60">
                        <span className="mb-1 block text-[11px] font-semibold tracking-[0.1em] text-white/40 uppercase">Old</span>
                        <Text>{t.before}</Text>
                      </p>
                      <p className="m-0 text-[14px] leading-[1.55] text-white/90">
                        <span className="mb-1 block text-[11px] font-semibold tracking-[0.1em] text-[var(--c-pop)] uppercase">New</span>
                        <Text>{t.after}</Text>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <p className={`${BODY} mt-8`}>
              <Text>{ERP.feedback}</Text>
            </p>
          </Section>

          {/* ---------- Reflection ---------- */}
          <Section>
            <h2 className={H2}>What I would do differently next time</h2>
            <ul className="m-0 mt-6 grid gap-3 pl-5">
              <li className={BODY}>
                <Text>{ERP.differently}</Text>
              </li>
            </ul>
            <h3 className={`${H3} mt-10`}>What I&apos;d measure next</h3>
            <ul className="m-0 mt-4 grid gap-2 pl-5">
              {ERP.measure.map((m) => (
                <li key={m} className={BODY}>
                  {m}
                </li>
              ))}
            </ul>
          </Section>

          {/* ---------- Sources ---------- */}
          <Section className="mt-14 border-t border-line !pt-10">
            <h2 className={H3}>{ERP.sourcesTitle}</h2>
            <ul className="m-0 mt-4 grid gap-2 pl-5">
              {ERP.sources.map((x) => (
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
