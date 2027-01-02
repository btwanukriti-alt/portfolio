import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '@/data/projects'
import type { Brand } from '@/data/galleries'
import type { StoryImage } from '@/data/collegeErpStory'
import { ALZ, type Feature, type Layout } from '@/data/alzyonStory'
import SiteHeader from '../SiteHeader'
import Contact from '../Contact'
import { Reveal, SplitReveal } from '../Reveal'
import Interaction, { type Act } from './Interaction'
import ShowcaseVideo from '../ShowcaseVideo'
import ErpSideNav from '../college/ErpSideNav'
import { AllWork, MoreScreens } from '../story/StoryParts'

// Alzyon case study: what it is, the problem and the market facts the product answers, then the terminal and alerts in depth and Quant Lab, all playing on the real
// screens with the details that matter in it, and the website and motion. Copy is in alzyonStory.ts.

const H2 = 'm-0 font-title text-[clamp(28px,3vw,42px)] leading-[1.1] font-bold tracking-[-0.03em] text-ink text-balance'
const H3 = 'm-0 font-title text-[clamp(19px,1.5vw,22px)] leading-[1.3] font-semibold tracking-[-0.015em] text-ink'
const BODY = 'm-0 text-[clamp(16px,1.15vw,18px)] leading-[1.65] text-[#3B3B40]'
const KICK = 'm-0 text-[12px] leading-none font-semibold tracking-[0.12em] uppercase'
const CAP = 'm-0 mt-3 text-[14px] leading-[1.5] text-muted'
const BACKDROP = 'rounded-[clamp(14px,1.6vw,22px)] bg-[linear-gradient(160deg,var(--c-accent),var(--c-deep))] p-[clamp(10px,2.6vw,36px)]'

const NAV: [string, string][] = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ['terminal', 'Trading terminal'],
  ['alerts', 'Alerts'],
  ['quant-lab', 'Quant Lab'],
  ['beyond', 'Website and motion'],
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

// Diagrams of how the terminal's panels share the space. The heights are parts of the side column.
const PANELS = ['Asset info', 'Regime', 'Watchlist', 'Trades']
// Icons in the same order: info, gauge, list, trades.
const ICONS = ['M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12ZM8 7.5V11M8 5.2v.1', 'M2 11.5a6 6 0 0 1 12 0M8 11.5 10.5 7.5', 'M5.5 4H14M5.5 8H14M5.5 12H14M2.3 4h.1M2.3 8h.1M2.3 12h.1', 'M5 13V3M2.5 5.5 5 3l2.5 2.5M11 3v10M8.5 10.5 11 13l2.5-2.5']
const HEIGHTS: Record<Layout['side'], number[]> = { open: [5, 4, 4, 5], resized: [3, 3, 9, 3], peek: [] }

function Layouts({ items }: { items: Layout[] }) {
  return (
    <ul className="m-0 mt-5 grid list-none gap-5 p-0 min-[701px]:grid-cols-3">
      {items.map((l) => (
        <li key={l.label}>
          <div className="relative flex aspect-[16/11] gap-1.5 overflow-hidden rounded-[12px] bg-[var(--c-soft)] p-2.5" aria-hidden="true">
            <div className={`flex flex-1 items-center rounded-[6px] bg-white text-[13px] font-semibold text-ink ${l.side === 'peek' ? 'pl-[18%]' : 'justify-center'}`}>Chart</div>
            {l.side === 'peek' ? (
              <>
                <div className="flex w-7 flex-col items-center gap-1.5 rounded-[6px] bg-white py-1.5">
                  {ICONS.map((d, i) => (
                    <span key={d} className={`flex size-5 items-center justify-center rounded-[5px] ${i === 1 ? 'bg-[var(--c-accent)] text-white' : 'text-ink'}`}>
                      <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d={d} />
                      </svg>
                    </span>
                  ))}
                </div>
                <div className="absolute top-8 right-[50px] flex h-[34%] w-[36%] items-center justify-center rounded-[6px] bg-[var(--c-accent)] text-[12px] leading-none font-medium text-white shadow-[0_8px_24px_rgba(4,10,30,0.25)]">
                  {PANELS[1]}
                </div>
              </>
            ) : (
              <div className="flex w-[36%] flex-col gap-1.5">
                {PANELS.map((p, i) => (
                  <div
                    key={p}
                    style={{ flexGrow: HEIGHTS[l.side][i], flexBasis: 0 }}
                    className={`flex min-h-0 items-center justify-center rounded-[6px] text-[12px] leading-none font-medium ${l.side === 'resized' && i === 2 ? 'bg-[var(--c-accent)] text-white' : 'bg-[color-mix(in_srgb,var(--c-accent)_16%,white)] text-ink'}`}
                  >
                    {p}
                  </div>
                ))}
              </div>
            )}
          </div>
          <p className="m-0 mt-2.5 text-[14px] leading-[1.45] text-muted">{l.label}</p>
        </li>
      ))}
    </ul>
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
            <h3 className={`${H3} mt-12`}>{ALZ.groundsTitle}</h3>
            <ul className="m-0 mt-5 list-none border-t border-line p-0">
              {ALZ.grounds.map((g) => (
                <Reveal as="li" key={g.title} className="grid gap-x-8 gap-y-3 border-b border-line py-6 min-[701px]:grid-cols-2">
                  <div>
                    <p className="m-0 font-title text-[18px] leading-[1.35] font-semibold tracking-[-0.01em] text-ink">{g.title}</p>
                    <p className="m-0 mt-1.5 text-[16px] leading-[1.6] text-[#3B3B40]">{g.text}</p>
                  </div>
                  <p className="m-0 self-center border-l-2 border-[var(--c-accent)] pl-4 text-[16px] leading-[1.55] font-medium text-ink">{g.answer}</p>
                </Reveal>
              ))}
            </ul>
          </Section>

          {/* ---------- The terminal and alerts lead, each with its details ---------- */}
          {([['terminal', ALZ.terminal], ['alerts', ALZ.alertsFeature]] as [string, Feature][]).map(([id, f]) => (
            <Section key={id} id={id}>
              <p className="m-0 mb-3 text-[15px] leading-[1.4] font-semibold text-[var(--c-accent)]">{f.name}</p>
              <h2 className={H2}>{f.title}</h2>
              <p className={`${BODY} mt-5`}>{f.text}</p>
              <div className="mt-8">
                <Stage image={f.image} play={f.play} label={f.text} />
              </div>
              <ul className="m-0 mt-12 grid list-none gap-12 p-0">
                {f.details.map((d) => (
                  <Reveal as="li" key={d.title} className={d.small ? 'grid items-center gap-x-10 gap-y-5 min-[701px]:grid-cols-2' : ''}>
                    <div>
                      <h3 className={H3}>{d.title}</h3>
                      <p className={`${BODY} mt-2`}>{d.text}</p>
                    </div>
                    {d.layouts && <Layouts items={d.layouts} />}
                    {d.image && (
                      <img
                        className={`block h-auto w-full rounded-[clamp(10px,1.2vw,16px)] ${d.small ? 'max-w-[380px] justify-self-center' : 'mt-5'}`}
                        src={d.image.src}
                        alt={d.image.alt}
                        width={d.image.width}
                        height={d.image.height}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </Reveal>
                ))}
              </ul>
            </Section>
          ))}

          <Section id="quant-lab">
            <h2 className={H2}>{ALZ.labTitle}</h2>
            <p className={`${BODY} mt-5`}>{ALZ.labIntro}</p>
            <ol className="m-0 mt-12 grid list-none gap-[clamp(56px,9vh,96px)] p-0">
              {ALZ.lab.map((f) => (
                <li key={f.name}>
                  <p className="m-0 text-[14px] leading-[1.4] font-semibold text-[var(--c-accent)]">{f.name}</p>
                  <h3 className="m-0 mt-2 font-title text-[clamp(22px,2vw,28px)] leading-[1.2] font-semibold tracking-[-0.02em] text-ink text-balance">{f.title}</h3>
                  <p className={`${BODY} mt-3`}>{f.text}</p>
                  <div className="mt-7">
                    <Stage image={f.image} play={f.play} label={f.text} />
                  </div>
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

          <details className="mt-16 border-t border-line pt-5 text-[14px] leading-[1.5] text-muted">
            <summary className="w-fit cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{ALZ.referencesTitle}</summary>
            <ul className="m-0 mt-3 grid list-none gap-2 p-0">
              {ALZ.references.map(([label, href]) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </main>

      <Contact current={project.slug} />
    </div>
  )
}
