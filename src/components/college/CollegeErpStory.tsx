import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '@/data/projects'
import type { Brand } from '@/data/galleries'
import { ERP, type StoryImage } from '@/data/collegeErpStory'
import SiteHeader from '../SiteHeader'
import ShowcaseVideo from '../ShowcaseVideo'
import Contact from '../Contact'
import { Reveal, SplitReveal } from '../Reveal'
import { BeforeAfter, DrawerClip } from './ErpMotion'

// Long-form College Group ERP case study: one calm column of sentence headings, a facts strip, a
// still grey "old way", rejected ideas, the final design piece by piece, honest counts and a
// reflection. Motion only in the hero video and the drill-down loop. Copy is in collegeErpStory.ts.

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

const H2 = 'm-0 font-title text-[clamp(28px,3.4vw,48px)] leading-[1.08] font-bold tracking-[-0.03em] text-ink text-balance'
const H3 = 'm-0 font-title text-[clamp(19px,1.6vw,24px)] leading-[1.25] font-semibold tracking-[-0.015em] text-ink'
const BODY = 'm-0 text-[clamp(17px,1.25vw,19px)] leading-[1.6] text-ink'
const KICK = 'm-0 text-[12px] leading-none font-semibold tracking-[0.1em] uppercase'
const COL = 'mx-auto w-full max-w-[760px]'
const WIDE = 'mx-auto w-full max-w-[1120px]'

function Shot({ image, label, tone = 'plain', eager = false }: { image: StoryImage; label?: string; tone?: 'plain' | 'before'; eager?: boolean }) {
  // The label sits above the picture, not on it, so it never covers a small crop on a phone.
  return (
    <Reveal as="figure" className="m-0">
      {label && (
        <figcaption className={`mb-3 inline-flex rounded-full px-3 py-1.5 text-[11px] leading-none font-semibold tracking-[0.1em] uppercase ${tone === 'before' ? 'bg-[#3B3B40] text-white' : 'bg-[var(--c-accent)] text-white'}`}>
          {label}
        </figcaption>
      )}
      <img
        className={`block h-auto w-full rounded-[clamp(12px,1.4vw,20px)] ring-1 ${tone === 'before' ? 'ring-[#D9D9DE] grayscale-[0.35]' : 'ring-[#E4E7EE]'}`}
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </Reveal>
  )
}

function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`mt-[clamp(72px,12vh,140px)] ${className}`}>
      {children}
    </section>
  )
}

export default function CollegeErpStory({ project, brand }: { project: Project; brand: Brand }) {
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

      <main className="mx-auto max-w-[var(--max)] px-[var(--gutter)] pt-[120px] pb-[clamp(80px,12vh,140px)]">
        <Link
          href="/#work"
          className="inline-block text-[15px] leading-none font-medium text-muted no-underline transition-colors duration-200 ease-[ease] hover:text-ink focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          ← All work
        </Link>

        {/* ---------- Hero ---------- */}
        <header className={`${WIDE} mt-[clamp(28px,5vh,56px)]`}>
          <Reveal as="p" className="m-0 inline-flex flex-wrap gap-1 rounded-[18px] bg-[var(--c-soft)] px-4 py-[7px] text-[13px] leading-[1.4] font-semibold text-[var(--c-accent)]">
            <Text>{ERP.chip}</Text>
          </Reveal>
          <SplitReveal as="h1" className="m-0 mt-6 max-w-[20ch] font-title text-[clamp(38px,5.2vw,76px)] leading-[1.02] font-bold tracking-[-0.035em] text-ink" text={ERP.title} />
          <Reveal as="p" className="m-0 mt-6 max-w-[52ch] text-[clamp(19px,1.7vw,24px)] leading-[1.45] text-muted" delay={150}>
            {ERP.lede}
          </Reveal>

          <Reveal className="mt-[clamp(36px,6vh,64px)] grid grid-cols-1 gap-x-8 gap-y-5 border-t border-line pt-7 min-[560px]:grid-cols-2 min-[1001px]:grid-cols-5">
            {ERP.facts.map(([term, value]) => (
              <dl key={term} className="m-0 flex flex-col gap-2">
                <dt className={`${KICK} text-[var(--c-accent)]`}>{term}</dt>
                <dd className="m-0 text-[15px] leading-[1.5] font-medium text-ink">
                  <Text>{value}</Text>
                </dd>
              </dl>
            ))}
          </Reveal>
        </header>

        {/* Hero showcase video: the same MP4 as the work card, full window width (see GalleryCaseStudy). */}
        {project.showcase && (
          <Reveal
            className="relative isolate mx-[calc(50%-50vw)] mt-[clamp(48px,8vh,88px)] aspect-video w-screen overflow-hidden bg-[var(--c-tint)] portrait:mx-[calc(50%-min(50vw,24.1875svh))] portrait:aspect-[9/16] portrait:w-[min(100vw,48.375svh)]"
            delay={200}
          >
            <ShowcaseVideo className="pointer-events-none absolute inset-0 h-full w-full border-0" slug={project.slug} title={`${project.title} showcase`} />
          </Reveal>
        )}

        {/* ---------- TL;DR ---------- */}
        <Section className={COL}>
          <Reveal as="ol" className="m-0 grid list-none gap-6 p-0">
            {ERP.tldr.map(([k, v]) => (
              <li key={k} className="grid gap-2 min-[701px]:grid-cols-[150px_1fr] min-[701px]:gap-6">
                <span className={`${KICK} pt-1.5 text-muted`}>{k}</span>
                <span className={BODY}>{v}</span>
              </li>
            ))}
          </Reveal>
        </Section>

        {/* ---------- The old way: grey, still ---------- */}
        <section className="mx-[calc(50%-50vw)] mt-[clamp(72px,12vh,140px)] bg-[#F2F2F4] px-[var(--gutter)] py-[clamp(64px,10vh,120px)]">
          <div className={COL}>
            <p className={`${KICK} text-muted`}>Before</p>
            <h2 className={`${H2} mt-4`}>{ERP.oldTitle}</h2>
            <p className={`${BODY} mt-6 text-[#3B3B40]`}>{ERP.oldIntro}</p>
          </div>
          <div className={`${WIDE} mt-10`}>
            <Shot image={ERP.before.finance} label="Before" tone="before" />
          </div>

          <div className={`${COL} mt-[clamp(56px,8vh,96px)]`}>
            <h3 className={H3}>{ERP.problemsTitle}</h3>
            <ol className="m-0 mt-8 grid list-none gap-8 p-0">
              {ERP.problems.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[2.2em_1fr] gap-x-3">
                  <span className="font-title text-[22px] leading-[1.1] font-bold text-[#8E8E93]">{i + 1}</span>
                  <div>
                    <p className="m-0 text-[18px] leading-[1.35] font-semibold text-ink">{p.title}</p>
                    <p className="m-0 mt-2 text-[16px] leading-[1.6] text-[#3B3B40]">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className={`${WIDE} mt-[clamp(48px,7vh,80px)] grid gap-[clamp(12px,1.6vw,24px)]`}>
            <Shot image={ERP.before.sheet} label="Before · the export" tone="before" />
            <div className="grid gap-[clamp(12px,1.6vw,24px)] min-[801px]:grid-cols-2">
              <Shot image={ERP.before.staff} label="Before · staff" tone="before" />
              <Shot image={ERP.before.settlements} label="Before · settlements" tone="before" />
            </div>
            <p className="m-0 text-[14px] leading-[1.5] text-muted">
              <Text>{ERP.beforeNote}</Text>
            </p>
          </div>
        </section>

        {/* ---------- Who + insight ---------- */}
        <Section className={COL}>
          <h2 className={H2}>{ERP.usersTitle}</h2>
          <p className={`${BODY} mt-6`}>
            <Text>{ERP.users}</Text>
          </p>
          <ul className="m-0 mt-8 grid list-none gap-3 p-0">
            {ERP.useCases.map((u) => (
              <li key={u.job} className="grid gap-1 rounded-[16px] bg-[#F6F7F9] p-5 min-[701px]:grid-cols-[1fr_auto] min-[701px]:items-center min-[701px]:gap-6">
                <span className="text-[16px] leading-[1.45] font-semibold text-ink">{u.job}</span>
                <span className="text-[14px] leading-[1.45] text-muted">
                  <Text>{u.who}</Text> · {u.where}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section className={COL}>
          <Reveal as="p" className="m-0 border-l-[3px] border-[var(--c-accent)] pl-6 font-title text-[clamp(26px,3vw,40px)] leading-[1.2] font-semibold tracking-[-0.02em] text-[var(--c-accent)]">
            {ERP.insight}
          </Reveal>
        </Section>

        {/* ---------- Rejected ideas ---------- */}
        <Section className={COL}>
          <h2 className={H2}>{ERP.rejectedTitle}</h2>
          <p className={`${BODY} mt-6 text-muted`}>
            <Text>{ERP.rejectedIntro}</Text>
          </p>
          <ul className="m-0 mt-10 grid list-none gap-10 p-0">
            {ERP.rejected.map((r) => (
              <li key={r.title}>
                <p className="m-0 flex items-start gap-3 text-[18px] leading-[1.35] font-semibold text-ink">
                  <span aria-hidden="true">❌</span>
                  <span>
                    <span className="sr-only">Rejected: </span>
                    {r.title}
                  </span>
                </p>
                <p className="m-0 mt-2 pl-[2.1em] text-[16px] leading-[1.6] text-[#3B3B40]">
                  <Text>{r.why}</Text>
                </p>
                {r.image && (
                  <div className="mt-4 pl-[2.1em]">
                    <Shot image={r.image} label="Earlier version" tone="before" />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Section>

        {/* ---------- Before / after ---------- */}
        <Section className={WIDE}>
          <h2 className={`${H2} mb-8 max-w-[760px]`}>{ERP.compareTitle}</h2>
          <Reveal>
            <BeforeAfter before={ERP.compare.before} after={ERP.compare.after} />
          </Reveal>
          <p className="m-0 mt-3 text-[14px] leading-[1.5] text-muted">Drag across the picture or use the slider. Every figure is sample data.</p>
        </Section>

        {/* ---------- Key decisions ---------- */}
        <Section className={COL}>
          <h2 className={H2}>{ERP.decisionsTitle}</h2>
          <ol className="m-0 mt-10 grid list-none gap-10 p-0">
            {ERP.decisions.map((d, i) => (
              <li key={d.title} className="grid grid-cols-[2.2em_1fr] gap-x-3">
                <span className="font-title text-[22px] leading-[1.1] font-bold text-[var(--c-accent)]">{i + 1}</span>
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
                {'clip' in d && d.clip && (
                  <div className="col-span-2 mt-8 min-[1001px]:-mx-[180px]">
                    <DrawerClip />
                    <p className="m-0 mt-3 text-[14px] leading-[1.5] text-muted">The dashboard, then a college, then one of its programs. Every figure is sample data.</p>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </Section>

        {/* ---------- Final design ---------- */}
        <Section>
          <div className={COL}>
            <p className={`${KICK} text-[var(--c-accent)]`}>After</p>
            <h2 className={`${H2} mt-4`}>{ERP.finalTitle}</h2>
          </div>
          <ol className="m-0 mt-[clamp(40px,6vh,72px)] grid list-none gap-[clamp(64px,10vh,120px)] p-0">
            {ERP.pieces.map((p, i) => (
              <li key={p.title}>
                <div className={`${COL} grid grid-cols-[2.2em_1fr] gap-x-3`}>
                  <span className="font-title text-[24px] leading-[1.1] font-bold text-[var(--c-pop)]">{i + 1}</span>
                  <div>
                    <h3 className={H3}>{p.title}</h3>
                    <p className={`${BODY} mt-3`}>
                      <Text>{p.text}</Text>
                    </p>
                  </div>
                </div>
                {p.image && (
                  <div className={`${WIDE} mt-8 ${p.image.height > p.image.width ? 'max-w-[860px]' : ''}`}>
                    <Shot image={p.image} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </Section>

        {/* ---------- Outcomes ---------- */}
        <Section className={COL}>
          <h2 className={H2}>{ERP.outcomesTitle}</h2>
          <p className={`${BODY} mt-6 text-muted`}>{ERP.outcomesIntro}</p>

          <div className="mt-10 grid gap-4">
            {ERP.tasks.map((t) => (
              <Reveal key={t.task} className="rounded-[20px] bg-[var(--c-soft)] p-[clamp(20px,2.4vw,32px)]">
                <p className="m-0 text-[18px] leading-[1.35] font-semibold text-ink">{t.task}</p>
                <dl className="m-0 mt-4 grid gap-4 min-[701px]:grid-cols-2 min-[701px]:gap-6">
                  <div>
                    <dt className={`${KICK} text-[#6E6E73]`}>Old screens</dt>
                    <dd className="m-0 mt-2 text-[15px] leading-[1.55] text-[#3B3B40]">
                      <Text>{t.before}</Text>
                    </dd>
                  </div>
                  <div>
                    <dt className={`${KICK} text-[var(--c-accent)]`}>New design</dt>
                    <dd className="m-0 mt-2 text-[15px] leading-[1.55] font-medium text-ink">
                      <Text>{t.after}</Text>
                    </dd>
                  </div>
                </dl>
              </Reveal>
            ))}
          </div>

          <dl className="m-0 mt-10 grid gap-6 border-t border-line pt-8 min-[701px]:grid-cols-3">
            {ERP.counts.map(([n, what]) => (
              <div key={n}>
                <dt className="font-title text-[clamp(28px,2.6vw,36px)] leading-none font-bold tracking-[-0.02em] text-[var(--c-accent)]">{n}</dt>
                <dd className="m-0 mt-2 text-[15px] leading-[1.5] text-muted">{what}</dd>
              </div>
            ))}
          </dl>

          <p className={`${BODY} mt-10`}>
            <Text>{ERP.feedback}</Text>
          </p>
        </Section>

        {/* ---------- Reflection ---------- */}
        <Section className={COL}>
          <h2 className={H2}>{ERP.reflectTitle}</h2>
          <h3 className={`${H3} mt-8`}>What I&apos;d do differently</h3>
          <p className={`${BODY} mt-3`}>
            <Text>{ERP.differently}</Text>
          </p>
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
        <Section className={`${COL} border-t border-line pt-10`}>
          <h2 className={`${H3}`}>{ERP.sourcesTitle}</h2>
          <ul className="m-0 mt-4 grid gap-2 pl-5">
            {ERP.sources.map((x) => (
              <li key={x} className="text-[15px] leading-[1.55] text-muted">
                <Text>{x}</Text>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <Contact current={project.slug} />
    </div>
  )
}
