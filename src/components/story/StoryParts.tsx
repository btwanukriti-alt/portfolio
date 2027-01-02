import Link from 'next/link'
import type { ReactNode } from 'react'
import type { StoryImage } from '@/data/collegeErpStory'
import { Reveal } from '../Reveal'

// Pieces shared by the long-form case studies: the users' questions, the key decisions with the part of
// the interface each one is about, the smaller screens, and the closing table of what to validate.

export const H2 = 'm-0 font-title text-[clamp(28px,3vw,42px)] leading-[1.1] font-bold tracking-[-0.03em] text-ink text-balance'
export const H3 = 'm-0 font-title text-[clamp(19px,1.5vw,22px)] leading-[1.3] font-semibold tracking-[-0.015em] text-ink'
export const BODY = 'm-0 text-[clamp(16px,1.15vw,18px)] leading-[1.65] text-[#3B3B40]'
export const KICK = 'm-0 text-[12px] leading-none font-semibold tracking-[0.12em] uppercase'
export const CAP = 'm-0 mt-3 text-[14px] leading-[1.5] text-muted'
export const BACKDROP = 'rounded-[clamp(14px,1.6vw,22px)] bg-[linear-gradient(160deg,var(--c-accent),var(--c-deep))] p-[clamp(10px,2.6vw,36px)]'

export type Rect = [x: number, y: number, w: number, h: number]
// rect is in the image's own pixels. Without it, the whole image shows.
export type Shot = { image: StoryImage; rect?: Rect; label?: string }
export type Decision = { title: string; text: string; trade: string; shots?: Shot[]; caption?: string }
export type Role = { name: string; sees: string; need: string }
export type MoreScreen = { title: string; text: string; image: StoryImage; rect?: Rect }

// Above the title on phones and tablets. From 1200px the side column has its own button.
export function AllWork() {
  return (
    <Link
      href="/#work"
      className="mb-9 flex w-fit items-center rounded-full border border-line bg-white px-4 py-3 text-[14px] leading-none font-semibold text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent min-[1200px]:hidden"
    >
      ← All work
    </Link>
  )
}

// One part of a screen, large enough to read.
export function Crop({ image, rect }: { image: StoryImage; rect?: Rect }) {
  const [x, y, w, h] = rect ?? [0, 0, image.width, image.height]
  return (
    <div className="relative w-full overflow-hidden" style={{ aspectRatio: `${w} / ${h}` }}>
      <img
        className="absolute top-0 left-0 block h-auto max-w-none"
        style={{ width: `${(image.width / w) * 100}%`, transform: `translate(${(-x / image.width) * 100}%, ${(-y / image.height) * 100}%)` }}
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

export type Need = { title: string; text: string; answer: string }

// The head of a feature section: its name, the point it makes, then how it works.
export function FeatureHead({ name, title, text }: { name: string; title: string; text: string }) {
  return (
    <>
      <p className="m-0 mb-3 text-[15px] leading-[1.4] font-semibold text-[var(--c-accent)]">{name}</p>
      <h2 className={H2}>{title}</h2>
      <p className={`${BODY} mt-5`}>{text}</p>
    </>
  )
}

// What the product has to cover on the left, what the design does about it on the right.
export function Needs({ items }: { items: readonly Need[] }) {
  return (
    <ul className="m-0 mt-8 list-none border-t border-line p-0">
      {items.map((n) => (
        <Reveal as="li" key={n.title} className="grid gap-x-8 gap-y-3 border-b border-line py-6 min-[701px]:grid-cols-2">
          <div>
            <p className="m-0 font-title text-[18px] leading-[1.35] font-semibold tracking-[-0.01em] text-ink">{n.title}</p>
            <p className="m-0 mt-1.5 text-[16px] leading-[1.6] text-[#3B3B40]">{n.text}</p>
          </div>
          <p className="m-0 self-center border-l-2 border-[var(--c-accent)] pl-4 text-[16px] leading-[1.55] font-medium text-ink">{n.answer}</p>
        </Reveal>
      ))}
    </ul>
  )
}

// What was designed, as short labelled facts.
export function Made({ items }: { items: readonly [string, string][] }) {
  return (
    <dl className="m-0 mt-5 grid gap-x-8 gap-y-6 border-y border-line py-6 min-[560px]:grid-cols-2">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className={`${KICK} text-muted`}>{k}</dt>
          <dd className="m-0 mt-2 text-[15px] leading-[1.5] font-medium text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

// Who uses it: the question each person brings leads, because the design answers the question.
export function Roles({ roles }: { roles: readonly Role[] }) {
  return (
    <ul className={`m-0 mt-8 grid list-none gap-3 p-0 ${roles.length === 2 ? 'min-[701px]:grid-cols-2' : 'min-[701px]:grid-cols-3'}`}>
      {roles.map((r) => (
        <Reveal as="li" key={r.name} className="flex flex-col rounded-[18px] bg-[var(--c-soft)] p-[clamp(20px,2vw,26px)]">
          <p className="m-0 text-[15px] leading-[1.3] font-semibold text-ink">{r.name}</p>
          <p className="m-0 mt-1 text-[13px] leading-[1.4] font-medium text-[var(--c-accent)]">{r.sees}</p>
          <p className="m-0 mt-6 font-title text-[19px] leading-[1.35] font-semibold tracking-[-0.01em] text-ink min-[701px]:mt-auto min-[701px]:pt-8">{r.need}</p>
        </Reveal>
      ))}
    </ul>
  )
}

// Each decision: the choice and its reason, the cost, then the part of the interface it shaped.
export function Decisions({ items, media, plainTrade }: { items: readonly Decision[]; media?: Record<number, ReactNode>; plainTrade?: boolean }) {
  return (
    <ol className="m-0 mt-10 grid list-none gap-[clamp(56px,8vh,88px)] p-0">
      {items.map((d, i) => (
        <li key={d.title}>
          <span className="font-title text-[15px] font-bold text-[var(--c-accent)] tabular-nums">0{i + 1}</span>
          <h3 className={`${H3} mt-2`}>{d.title}</h3>
          <p className={`${BODY} mt-3`}>{d.text}</p>
          <p className="m-0 mt-3 text-[15px] leading-[1.55] text-muted">
            {!plainTrade && <span className="font-semibold text-ink">Trade-off: </span>}
            {d.trade}
          </p>
          {media?.[i]}
          {d.shots && (
            <Reveal as="figure" className="m-0 mt-7">
              <div className={`${BACKDROP} grid gap-[clamp(10px,1.6vw,22px)]`}>
                {d.shots.map((s, k) => (
                  <div key={k}>
                    {s.label && <p className="m-0 mb-2.5 text-[13px] leading-[1.4] font-semibold text-white">{s.label}</p>}
                    <div className="overflow-hidden rounded-[clamp(8px,1vw,14px)] shadow-[0_20px_60px_rgba(4,10,30,0.35)]">
                      <Crop image={s.image} rect={s.rect} />
                    </div>
                  </div>
                ))}
              </div>
              {d.caption && <figcaption className={CAP}>{d.caption}</figcaption>}
            </Reveal>
          )}
        </li>
      ))}
    </ol>
  )
}

// Screens that support the story: smaller, with one line each.
export function MoreScreens({ title, items }: { title: string; items: readonly MoreScreen[] }) {
  return (
    <div className="mt-[clamp(64px,10vh,112px)]">
      <h3 className={H3}>{title}</h3>
      <ul className="m-0 mt-7 grid list-none gap-x-5 gap-y-10 p-0 min-[701px]:grid-cols-2">
        {items.map((m) => (
          <Reveal as="li" key={m.title}>
            <div className="rounded-[18px] bg-[linear-gradient(160deg,var(--c-accent),var(--c-deep))] p-[clamp(10px,1.4vw,18px)]">
              <div className="overflow-hidden rounded-[10px]">
                <Crop image={m.image} rect={m.rect ?? [0, 0, m.image.width, Math.min(m.image.height, Math.round(m.image.width * 0.625))]} />
              </div>
            </div>
            <p className="m-0 mt-4 text-[16px] leading-[1.35] font-semibold text-ink">{m.title}</p>
            <p className="m-0 mt-1.5 text-[15px] leading-[1.55] text-muted">{m.text}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
