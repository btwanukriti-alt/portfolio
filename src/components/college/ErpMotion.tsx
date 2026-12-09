'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { reducedMotion } from '@/lib/gsap'
import type { StoryImage } from '@/data/collegeErpStory'

const S = '/case-studies/college-erp/final'

// The drill-down, step by step, built from the redesigned screens (made-up data). A cursor clicks a
// college row, its drawer slides in from the right; it clicks a program, the program drawer slides in
// over it and the college name stays visible as a spine on the left; then it opens a department
// the same way. The clicked row is highlighted each time. Positions are in the 1440×1000 frame of the
// screens. Runs only while on screen; with reduced motion it shows the last step, still.
const W = 1440
const H = 1000
const pct = (n: number, of: number) => `${(n / of) * 100}%`
type Rect = [x: number, y: number, w: number, h: number]
const box = ([x, y, w, h]: Rect) => ({ left: pct(x, W), top: pct(y, H), width: pct(w, W), height: pct(h, H) })

// Each target: where the cursor clicks and the row or tab to highlight.
const TARGETS: { at: [number, number]; hl: Rect }[] = [
  { at: [500, 688], hl: [339, 654, 1038, 84] }, // Aster Engineering College row, revenue table
  { at: [372, 598], hl: [291, 565, 1047, 74] }, // B Tech row, college drawer
  { at: [470, 684], hl: [340, 653, 1047, 74] }, // Computer Science row, program drawer
]
const STEPS = ['Revenue by college', 'Click a college', 'Click a program', 'Click a department']

// Phases: 0 idle · 1 move · 2 click · 3 open, repeated for each target, then a hold.
const TIMES = [0, 500, 1300, 1700, 2900, 3700, 4100, 5300, 6100, 6500, 9300]
const LOOP = 10300

export function DrawerClip() {
  const el = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const [phase, setPhase] = useState(0)
  const [still, setStill] = useState(false)

  useEffect(() => {
    const node = el.current
    if (!node) return
    if (reducedMotion()) {
      setStill(true)
      setPhase(9)
      return
    }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!on || still) return
    let timers: ReturnType<typeof setTimeout>[] = []
    const run = () => {
      timers = TIMES.map((t, i) => setTimeout(() => setPhase(i), t))
      timers.push(setTimeout(run, LOOP))
    }
    run()
    return () => timers.forEach(clearTimeout)
  }, [on, still])

  // Which level is open: 0 base, 1 college drawer, 2 program drawer, 3 department drawer.
  const level = phase >= 9 ? 3 : phase >= 6 ? 2 : phase >= 3 ? 1 : 0
  const target = phase >= 7 ? 2 : phase >= 4 ? 1 : 0
  const moving = [1, 4, 7].includes(phase)
  const clicked = [2, 5, 8].includes(phase)
  const showHl = [2, 5, 8].includes(phase)
  const hlIndex = phase >= 8 ? 2 : phase >= 5 ? 1 : 0
  const cursorAt: [number, number] = phase === 0 ? [1180, 880] : phase >= 10 ? TARGETS[2].at : TARGETS[target].at
  const step = phase >= 8 ? 3 : phase >= 5 ? 2 : phase >= 2 ? 1 : 0
  const ease = 'cubic-bezier(0.16,1,0.3,1)'

  return (
    <div>
      <div
        ref={el}
        className="relative isolate aspect-[1440/1000] w-full overflow-hidden rounded-[clamp(10px,1.2vw,16px)] bg-[#F4F6FA]"
        role="img"
        aria-label="Animation: on the revenue page, a click on Aster Engineering College opens its drawer. A click on B Tech opens the program drawer by department, with the college name kept as a spine on the left. A click on Computer Science opens its batches, with B Tech as the next spine."
      >
        <img className="absolute inset-0 h-full w-full" src={`${S}/clip-base.webp`} alt="" width={1440} height={1000} loading="lazy" decoding="async" />
        <div className="absolute inset-0 bg-[#0B1530]/35 transition-opacity duration-500" style={{ opacity: level >= 1 ? 1 : 0 }} />

        {/* College drawer: its programs. No spine, so nothing above the college shows. */}
        <img
          className="absolute h-auto rounded-l-[10px] rounded-r-[12px] shadow-[-24px_0_60px_rgba(8,21,58,0.28)]"
          style={{ ...box([242, 4, 1144, 987]), height: 'auto', transform: `translateX(${level >= 1 ? 0 : 110}%)`, transition: `transform 650ms ${ease}` }}
          src={`${S}/clip-college-c.webp`}
          alt=""
          width={1144}
          height={987}
          loading="lazy"
          decoding="async"
        />
        {/* Program drawer (B Tech, by department): the college it came from stays as a named spine. */}
        <div
          className="absolute"
          style={{ ...box([232, 8, 1203, 904]), transform: `translateX(${level >= 2 ? 0 : 110}%)`, transition: `transform 650ms ${ease}` }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-[12px] bg-white shadow-[-24px_0_60px_rgba(8,21,58,0.32)]">
            <img className="absolute left-0 top-0 h-full" style={{ width: `${(59 / 1203) * 100}%` }} src={`${S}/clip-spine-college.webp`} alt="" width={59} height={987} loading="lazy" decoding="async" />
            <img className="absolute top-0 h-auto" style={{ left: `${(59 / 1203) * 100}%`, width: `${(1144 / 1203) * 100}%` }} src={`${S}/clip-dept-c.webp`} alt="" width={1144} height={904} loading="lazy" decoding="async" />
          </div>
        </div>
        {/* Department drawer (Computer Science, by batch): B Tech becomes the next spine. */}
        <div
          className="absolute"
          style={{ ...box([291, 14, 1144, 860]), transform: `translateX(${level >= 3 ? 0 : 110}%)`, transition: `transform 650ms ${ease}` }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-[12px] bg-white shadow-[-24px_0_60px_rgba(8,21,58,0.32)]">
            <img className="absolute left-0 top-0 h-full" style={{ width: `${(59 / 1203) * 100}%` }} src={`${S}/clip-spine-btech.webp`} alt="" width={59} height={904} loading="lazy" decoding="async" />
            <img className="absolute top-0 h-auto" style={{ left: `${(59 / 1203) * 100}%`, width: `${(1144 / 1203) * 100}%` }} src={`${S}/clip-cs-c.webp`} alt="" width={1144} height={904} loading="lazy" decoding="async" />
          </div>
        </div>

        {/* Highlight on the clicked row or tab */}
        {!still && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-[10px] bg-[#4F86E8]/15 ring-2 ring-[#4F86E8] transition-opacity duration-300"
            style={{ ...box(TARGETS[hlIndex].hl), opacity: showHl ? 1 : 0 }}
          />
        )}

        {/* Cursor */}
        {!still && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-10 block w-[2.2%] min-w-[14px]"
            style={{
              left: pct(cursorAt[0], W),
              top: pct(cursorAt[1], H),
              transition: moving || phase === 0 ? `left 750ms ${ease}, top 750ms ${ease}` : 'none',
            }}
          >
            <span
              className="absolute top-0 left-0 size-[260%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4F86E8]/35 transition-[transform,opacity] duration-500"
              style={{ transform: `translate(-50%,-50%) scale(${clicked ? 1 : 0.2})`, opacity: clicked ? 1 : 0 }}
            />
            <svg viewBox="0 0 24 24" className="relative block h-auto w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" style={{ transform: `scale(${clicked ? 0.85 : 1})`, transition: 'transform 150ms ease' }}>
              <path d="M3 2l16 9.5-7 1.6-3.6 6.9z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </div>

      <ol className="m-0 mt-4 grid list-none grid-cols-2 gap-2 p-0 min-[701px]:grid-cols-4">
        {STEPS.map((s, i) => (
          <li
            key={s}
            className={`rounded-full px-3 py-2 text-center text-[13px] leading-[1.2] font-medium transition-colors duration-300 ${
              still || i === step ? 'bg-white text-[var(--c-accent)]' : 'bg-white/10 text-white/70'
            }`}
          >
            {i + 1}. {s}
          </li>
        ))}
      </ol>
    </div>
  )
}

// Old finance page vs the new dashboard, one over the other. Drag across the picture (touch-action
// pan-y keeps vertical scrolling native on phones) or use the slider under it, which is also the
// keyboard control.
export function BeforeAfter({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  aria = 'Compare the old finance page with the new dashboard',
}: {
  before: StoryImage
  after: StoryImage
  beforeLabel?: string
  afterLabel?: string
  aria?: string
}) {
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
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#3B3B40] px-3 py-1.5 text-[12px] leading-none font-semibold tracking-[0.08em] text-white uppercase">{beforeLabel}</span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[var(--c-accent)] px-3 py-1.5 text-[12px] leading-none font-semibold tracking-[0.08em] text-white uppercase">{afterLabel}</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={aria}
        className="mt-4 block w-full accent-[var(--c-accent)]"
      />
    </div>
  )
}
