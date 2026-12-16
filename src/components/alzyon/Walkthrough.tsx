'use client'

import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '@/lib/gsap'
import type { StoryImage } from '@/data/collegeErpStory'

// A product walkthrough played with a cursor, the way a screen recording shows an interface in
// use: the pointer glides to a button, presses it, and the screen responds. A caption names each
// action. Nothing glows or gets outlined. Coordinates are in each screen's own 1440-wide pixels.
// With reduced motion the last screen shows still.

export type WalkMove = { at: [number, number]; note: string; click?: boolean }
export type WalkStep = { image: StoryImage; moves: WalkMove[] }

const VW = 1440
const VH = 900
const GLIDE = 'left 900ms cubic-bezier(0.65,0,0.35,1), top 900ms cubic-bezier(0.65,0,0.35,1)'
const stepMs = (s: WalkStep) => 700 + s.moves.reduce((t, m) => t + 900 + 1500 + (m.click ? 520 : 0), 0)

export default function Walkthrough({ steps, label, dark = false }: { steps: WalkStep[]; label: string; dark?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const [still, setStill] = useState(false)
  const [idx, setIdx] = useState(0)
  const [cur, setCur] = useState<[number, number]>([1240, 780])
  const [note, setNote] = useState(steps[0].moves[0]?.note ?? '')
  const [noteKey, setNoteKey] = useState(0)
  const [press, setPress] = useState(false)

  useEffect(() => {
    const node = box.current
    if (!node) return
    if (reducedMotion()) {
      setStill(true)
      return
    }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!on || still) return
    let dead = false
    let k = 0
    const wait = (ms: number) => new Promise<void>((res, rej) => setTimeout(() => (dead ? rej(new Error('stop')) : res()), ms))
    const run = async () => {
      for (;;) {
        for (let i = 0; i < steps.length; i++) {
          setIdx(i)
          await wait(700)
          for (const m of steps[i].moves) {
            setNote(m.note)
            setNoteKey(++k)
            setCur(m.at)
            await wait(900)
            if (m.click) {
              setPress(true)
              await wait(260)
              setPress(false)
              await wait(260)
            }
            await wait(1500)
          }
        }
        setCur([1240, 780])
        await wait(600)
      }
    }
    run().catch(() => {})
    return () => {
      dead = true
    }
  }, [on, still, steps])

  const frame = `relative aspect-[1440/900] w-full overflow-hidden rounded-[clamp(8px,1vw,14px)] bg-[#020617] ${dark ? 'shadow-[0_30px_80px_rgba(0,0,0,0.55)]' : 'shadow-[0_24px_70px_rgba(4,10,30,0.35)]'}`

  if (still) {
    const last = steps[steps.length - 1].image
    return (
      <div ref={box} className={frame}>
        <img className="block h-auto w-full" src={last.src} alt={last.alt} width={last.width} height={last.height} loading="lazy" decoding="async" />
      </div>
    )
  }

  return (
    <div>
      <div ref={box} className={frame} role="img" aria-label={label}>
        {steps.map((s, i) => (
          <img
            key={`${s.image.src}-${i}`}
            className="absolute top-0 left-0 block h-auto w-full"
            style={{ opacity: i === idx ? 1 : 0, transition: 'opacity 450ms ease' }}
            src={s.image.src}
            alt=""
            width={s.image.width}
            height={s.image.height}
            loading="lazy"
            decoding="async"
          />
        ))}

        {/* Pointer: glides to each target; a press shrinks it and sends out a small ripple. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute z-10 block w-[1.9%] min-w-[11px]"
          style={{ left: `${(cur[0] / VW) * 100}%`, top: `${(cur[1] / VH) * 100}%`, transition: GLIDE }}
        >
          <span
            className="absolute top-0 left-0 size-[150%] rounded-full border-2 border-white/80"
            style={{
              transform: `translate(-50%,-50%) scale(${press ? 1 : 0.2})`,
              opacity: press ? 1 : 0,
              transition: press ? 'transform 260ms ease-out, opacity 100ms' : 'transform 400ms ease-out, opacity 400ms ease-out',
            }}
          />
          <svg
            viewBox="0 0 24 24"
            className="relative block w-full origin-top-left drop-shadow-[0_2px_5px_rgba(0,0,0,0.55)]"
            style={{ transform: `scale(${press ? 0.84 : 1})`, transition: 'transform 140ms ease' }}
          >
            <path d="M4 2.5v17.2l4.6-4.3 3 6.6 2.9-1.3-3-6.5 6.3-.3z" fill="#fff" stroke="#0B1020" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
        </span>

        {/* Caption: names the action as it happens. */}
        <div
          key={noteKey}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[4%] left-[3%] z-20 max-w-[62%] rounded-[0.8em] bg-[rgba(8,12,32,0.86)] px-[1.1em] py-[0.7em] text-[clamp(10px,1.2vw,15px)] leading-[1.3] font-medium text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md"
          style={{ animation: 'alz-cap-in 500ms cubic-bezier(0.16,1,0.3,1) both' }}
        >
          {note}
        </div>
      </div>

      {/* Progress: one segment per screen. */}
      <div aria-hidden="true" className="mt-3 flex gap-1.5">
        {steps.map((s, i) => (
          <span key={i} className={`h-[3px] flex-1 overflow-hidden rounded-full ${dark ? 'bg-white/15' : 'bg-black/10'}`}>
            <span
              key={i === idx ? `run-${idx}` : `idle-${i}`}
              className={`block h-full rounded-full ${dark ? 'bg-white/80' : 'bg-[var(--c-accent)]'}`}
              style={i === idx ? { width: '100%', animation: `alz-bar ${stepMs(s)}ms linear both` } : { width: i < idx ? '100%' : '0%' }}
            />
          </span>
        ))}
      </div>
      <style>{`@keyframes alz-cap-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes alz-bar{from{width:0}to{width:100%}}`}</style>
    </div>
  )
}
