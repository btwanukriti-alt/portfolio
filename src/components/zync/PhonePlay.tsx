'use client'

import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '@/lib/gsap'

// One task in the app, played on a phone: a touch lands on the control, and the next screen shows the result.
// The steps are listed beside the phone. A step can be clicked to jump to it. It runs only on screen, and
// with reduced motion it stays still until a step is clicked.
// tap: where the touch lands on this step's screen, in percent of the phone.
export type PhoneStep = { src: string; alt: string; note: string; tap?: [x: number, y: number] }

const HOLD = 2300

export default function PhonePlay({ steps }: { steps: PhoneStep[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const [idx, setIdx] = useState(0)
  const [touch, setTouch] = useState(false)

  useEffect(() => {
    const node = box.current
    if (!node || reducedMotion()) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!on) return
    const last = idx === steps.length - 1
    const press = steps[idx].tap ? setTimeout(() => setTouch(true), HOLD - 650) : undefined
    const go = setTimeout(() => {
      setTouch(false)
      setIdx(last ? 0 : idx + 1)
    }, last ? HOLD + 900 : HOLD)
    return () => {
      clearTimeout(press)
      clearTimeout(go)
    }
  }, [on, idx, steps])

  const tap = steps[idx].tap

  return (
    <div ref={box} className="grid items-center gap-[clamp(24px,4vw,56px)] min-[641px]:grid-cols-[minmax(0,320px)_minmax(0,1fr)] min-[641px]:justify-center">
      <div className="relative mx-auto aspect-[780/1688] w-full max-w-[320px]">
        {steps.map((s, i) => (
          <img
            key={s.src}
            className="absolute inset-0 block h-full w-full transition-opacity duration-400"
            style={{ opacity: i === idx ? 1 : 0 }}
            src={s.src}
            alt={i === idx ? s.alt : ''}
            width={780}
            height={1688}
            loading="lazy"
            decoding="async"
          />
        ))}
        {tap && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute size-11 rounded-full bg-[#1B1530]/30 ring-2 ring-white/80"
            style={{
              left: `${tap[0]}%`,
              top: `${tap[1]}%`,
              transform: `translate(-50%,-50%) scale(${touch ? 1 : 1.7})`,
              opacity: touch ? 1 : 0,
              transition: 'transform 320ms cubic-bezier(0.16,1,0.3,1), opacity 220ms ease',
            }}
          />
        )}
      </div>
      <ol className="m-0 grid list-none gap-2 p-0">
        {steps.map((s, i) => (
          <li key={s.src}>
            <button
              type="button"
              aria-current={i === idx ? 'step' : undefined}
              onClick={() => {
                setTouch(false)
                setIdx(i)
              }}
              className={`flex w-full cursor-pointer items-baseline gap-3 rounded-[14px] border-0 px-4 py-3 text-left font-[inherit] text-[16px] font-medium leading-[1.45] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${i === idx ? 'bg-white text-ink' : 'bg-transparent text-[#4A4560] hover:bg-white/50'}`}
            >
              <span className="text-[14px] font-semibold text-[var(--c-accent)] tabular-nums">{i + 1}</span>
              <span>{s.note}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
