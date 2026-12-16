'use client'

import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '@/lib/gsap'
import type { StoryImage } from '@/data/collegeErpStory'

// A product walkthrough in the style of a screen-recorded demo. Each step eases the camera in on
// one part of the screen, dims the rest with a soft spotlight (no outlines), and shows a caption
// card. A step with a click moves a cursor to its target and taps it before the next screen
// cross-fades in. Coordinates are in the screen's own 1440-wide pixels. With reduced motion the
// last screen shows still.

type Rect = [x: number, y: number, w: number, h: number]
export type WalkStep = { image: StoryImage; focus?: Rect; note: string; click?: [number, number] }

const VW = 1440
const VH = 900
const EASE = 'cubic-bezier(0.65,0,0.35,1)'

// Camera for a focus area: zoom so it fills about 70% of the window (1.15x to 1.9x), centred, and
// never past the screen's edges.
function camera(focus: Rect | undefined, imgH: number) {
  if (!focus) return { s: 1, tx: 0, ty: 0 }
  const [x, y, w, h] = focus
  const s = Math.max(1.15, Math.min(1.9, (0.72 * VW) / w, (0.72 * VH) / h))
  const cx = x + w / 2
  const cy = y + h / 2
  const tx = Math.min(0, Math.max(VW - s * VW, VW / 2 - s * cx))
  const ty = Math.min(0, Math.max(VH - s * imgH, VH / 2 - s * cy))
  return { s, tx, ty }
}

export default function Walkthrough({ steps, label, dark = false }: { steps: WalkStep[]; label: string; dark?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const [still, setStill] = useState(false)
  const [idx, setIdx] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [cur, setCur] = useState<[number, number] | null>(null)
  const [tap, setTap] = useState(false)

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
    const wait = (ms: number) => new Promise<void>((res, rej) => setTimeout(() => (dead ? rej(new Error('stop')) : res()), ms))
    const run = async () => {
      for (;;) {
        for (let i = 0; i < steps.length; i++) {
          const s = steps[i]
          setIdx(i)
          setZoom(false)
          setCur(null)
          await wait(i === 0 ? 700 : 900)
          if (s.focus) {
            setZoom(true)
            await wait(1300)
          }
          await wait(2300)
          if (s.click) {
            setCur(s.click)
            await wait(900)
            setTap(true)
            await wait(420)
            setTap(false)
            await wait(200)
          }
          if (s.focus) {
            setZoom(false)
            await wait(i === steps.length - 1 ? 1200 : 700)
          }
        }
      }
    }
    run().catch(() => {})
    return () => {
      dead = true
    }
  }, [on, still, steps])

  const frame = `relative aspect-[1440/900] w-full overflow-hidden rounded-[clamp(8px,1vw,14px)] ${dark ? 'bg-[#020617] shadow-[0_30px_80px_rgba(0,0,0,0.55)]' : 'bg-[#020617] shadow-[0_24px_70px_rgba(4,10,30,0.35)]'}`

  if (still) {
    const last = steps[steps.length - 1].image
    return (
      <div ref={box} className={frame}>
        <img className="block h-auto w-full" src={last.src} alt={last.alt} width={last.width} height={last.height} loading="lazy" decoding="async" />
      </div>
    )
  }

  const step = steps[idx]

  return (
    <div>
      <div ref={box} className={frame} role="img" aria-label={label}>
        {steps.map((s, i) => {
          const active = i === idx
          const h = (s.image.height * VW) / s.image.width
          const cam = active && zoom ? camera(s.focus, h) : { s: 1, tx: 0, ty: 0 }
          const f = s.focus
          return (
            <div
              key={`${s.image.src}-${i}`}
              className="absolute top-0 left-0 w-full origin-top-left will-change-transform"
              style={{
                height: `${(h / VH) * 100}%`,
                opacity: active ? 1 : 0,
                transform: `translate(${(cam.tx / VW) * 100}%, ${(cam.ty / h) * 100}%) scale(${cam.s})`,
                transition: `opacity 700ms ease, transform 1300ms ${EASE}`,
              }}
            >
              <img className="block h-auto w-full" src={s.image.src} alt="" width={s.image.width} height={s.image.height} loading="lazy" decoding="async" />
              {f && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    opacity: active && zoom ? 1 : 0,
                    transition: 'opacity 900ms ease',
                    background: `radial-gradient(ellipse ${((f[2] / VW) * 100 * 0.78).toFixed(2)}% ${((f[3] / h) * 100 * 0.85).toFixed(2)}% at ${(((f[0] + f[2] / 2) / VW) * 100).toFixed(2)}% ${(((f[1] + f[3] / 2) / h) * 100).toFixed(2)}%, rgba(2,6,23,0) 0%, rgba(2,6,23,0) 62%, rgba(2,6,23,0.62) 100%)`,
                  }}
                />
              )}
              {active && cur && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute z-10 block"
                  style={{ left: `${(cur[0] / VW) * 100}%`, top: `${(cur[1] / h) * 100}%`, width: `${2 / (zoom ? camera(s.focus, h).s : 1)}%`, minWidth: 10, animation: 'alz-cursor-in 800ms cubic-bezier(0.16,1,0.3,1) both' }}
                >
                  <span
                    className="absolute top-0 left-0 size-[180%] rounded-full bg-[#7FB2FF]/45 transition-[transform,opacity] duration-400"
                    style={{ transform: `translate(-50%,-50%) scale(${tap ? 1 : 0.1})`, opacity: tap ? 1 : 0 }}
                  />
                  <svg viewBox="0 0 24 24" className="relative block w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                    <path d="M4 2.5v17.2l4.6-4.3 3 6.6 2.9-1.3-3-6.5 6.3-.3z" fill="#fff" stroke="#0B1020" strokeWidth="1.3" strokeLinejoin="round" />
                  </svg>
                </span>
              )}
            </div>
          )
        })}

        {/* Caption card: slides in with each step. */}
        <div
          key={idx}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[4%] left-[3%] z-20 flex max-w-[62%] items-center gap-[0.9em] rounded-[0.9em] bg-[rgba(8,12,32,0.82)] px-[1.1em] py-[0.75em] text-[clamp(10px,1.2vw,15px)] leading-[1.3] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md"
          style={{ animation: 'alz-cap-in 600ms cubic-bezier(0.16,1,0.3,1) both' }}
        >
          <span className="font-semibold text-[#7FB2FF] tabular-nums">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <span className="font-medium">{step.note}</span>
        </div>
      </div>

      {/* Story-style progress: one segment per step. */}
      <div aria-hidden="true" className="mt-3 flex gap-1.5">
        {steps.map((s, i) => (
          <span key={i} className={`h-[3px] flex-1 overflow-hidden rounded-full ${dark ? 'bg-white/15' : 'bg-black/10'}`}>
            <span
              className={`block h-full rounded-full ${dark ? 'bg-white/80' : 'bg-[var(--c-accent)]'}`}
              style={
                i === idx
                  ? { width: '100%', animation: `alz-bar ${(i === 0 ? 700 : 900) + (s.focus ? 4300 : 2300) + (s.click ? 1520 : 0)}ms linear both` }
                  : { width: i < idx ? '100%' : '0%' }
              }
              key={i === idx ? `run-${idx}` : `idle-${i}`}
            />
          </span>
        ))}
      </div>
      <style>{`@keyframes alz-cap-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@keyframes alz-cursor-in{from{opacity:0;transform:translate(160%,180%)}to{opacity:1;transform:none}}@keyframes alz-bar{from{width:0}to{width:100%}}`}</style>
    </div>
  )
}
