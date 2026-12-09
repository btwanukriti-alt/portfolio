'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { reducedMotion } from '@/lib/gsap'
import type { StoryImage } from '@/data/collegeErpStory'

const S = '/case-studies/college-erp/final'

// The drill-down as a short loop, built from the redesigned screens: the dashboard, then the college
// drawer, then the programme drawer slide in over it. Pure CSS transforms (keyframes in globals.css),
// so iOS composites it like a video without decoding one. It only runs while on screen, and with
// reduced motion it rests on the last state.
export function DrawerClip() {
  const box = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!el || reducedMotion()) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={box}
      data-on={on ? '' : undefined}
      className="erp-clip relative isolate aspect-[1440/1000] w-full overflow-hidden rounded-[clamp(14px,1.6vw,24px)] bg-[#F4F6FA] ring-1 ring-[#E4E7EE]"
      role="img"
      aria-label="Animation: from the finance dashboard, the Aster Engineering College drawer slides in, then the B Tech drawer slides in over it, with each level kept as a spine on the left"
    >
      <img className="absolute inset-0 h-full w-full object-cover object-top" src={`${S}/f1-dashboard-top.webp`} alt="" width={1440} height={1000} loading="lazy" decoding="async" />
      <div className="erp-clip-dim absolute inset-0 bg-[#0B1530]/35" />
      <img
        className="erp-clip-d1 absolute top-[0.4%] right-[3.75%] h-auto w-[87.64%] rounded-[14px] shadow-[-24px_0_60px_rgba(8,21,58,0.25)]"
        src={`${S}/clip-college.webp`}
        alt=""
        width={1262}
        height={987}
        loading="lazy"
        decoding="async"
      />
      <img
        className="erp-clip-d2 absolute top-[1%] right-[0.5%] h-auto w-[83.5%] rounded-[14px] shadow-[-24px_0_60px_rgba(8,21,58,0.3)]"
        src={`${S}/clip-batch.webp`}
        alt=""
        width={1203}
        height={904}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

// Old finance page vs the new dashboard, one over the other. Drag across the picture (touch-action
// pan-y keeps vertical scrolling native on phones) or use the slider under it, which is also the
// keyboard control.
export function BeforeAfter({ before, after }: { before: StoryImage; after: StoryImage }) {
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)))
  }

  return (
    <div>
      <div
        className="relative aspect-[1440/1000] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-[clamp(14px,1.6vw,24px)] bg-white ring-1 ring-[#E4E7EE] select-none"
        onPointerDown={(e) => {
          dragging.current = true
          move(e)
        }}
        onPointerMove={(e) => dragging.current && move(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        onPointerLeave={() => (dragging.current = false)}
      >
        <img className="absolute inset-0 h-full w-full object-cover" src={after.src} alt={after.alt} width={after.width} height={after.height} loading="lazy" decoding="async" draggable={false} />
        <img
          className="absolute inset-0 h-full w-full object-cover grayscale-[0.4]"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          src={before.src}
          alt={before.alt}
          width={before.width}
          height={before.height}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <span className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-[var(--c-accent)]" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--c-accent)] text-[15px] text-white shadow-lg">↔</span>
        </span>
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#3B3B40] px-3 py-1.5 text-[12px] leading-none font-semibold tracking-[0.08em] text-white uppercase">Before</span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[var(--c-accent)] px-3 py-1.5 text-[12px] leading-none font-semibold tracking-[0.08em] text-white uppercase">After</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare the old finance page with the new dashboard"
        className="mt-4 block w-full accent-[var(--c-accent)]"
      />
    </div>
  )
}
