'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import { reducedMotion } from '@/lib/gsap'
import type { StoryImage } from '@/data/collegeErpStory'

// Motion for the "piece by piece" screens. Every screen is 1440 wide and is shown in a 1440×900
// window. Tall screens scroll through on their own (ScrollShot). Screens with an interaction play it
// with a cursor (FlowShot). Both run only on screen. With reduced motion they stay still and the
// window can be scrolled by hand.
const VW = 1440
const VH = 900
type Rect = [x: number, y: number, w: number, h: number]
// note: a short caption shown while the step is on screen. point: an area outlined before the click.
export type FlowStep = { image: StoryImage; click?: { at: [number, number]; hl: Rect }; note?: string; point?: Rect }

const pctW = (n: number) => `${(n / VW) * 100}%`
const pctH = (n: number) => `${(n / VH) * 100}%`
// How far a screen must move up to show its bottom, as a share of its own height.
const shiftOf = (img: StoryImage) => Math.max(0, 1 - (VH * img.width) / VW / img.height)
// Scroll speed: about 170 px of the screen per second.
const scrollMs = (img: StoryImage) => Math.round(((img.height * VW) / img.width - VH) / 0.17)
const EASE = 'cubic-bezier(0.45,0,0.55,1)'

function useOnScreen(ref: RefObject<HTMLElement | null>) {
  const [on, setOn] = useState(false)
  const [still, setStill] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (reducedMotion()) {
      setStill(true)
      return
    }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 })
    io.observe(node)
    return () => io.disconnect()
  }, [ref])
  return { on, still }
}

const WINDOW = 'relative aspect-[1440/900] w-full overflow-hidden rounded-[clamp(8px,1vw,14px)] bg-[#F4F6FA] shadow-[0_20px_60px_rgba(4,10,30,0.35)]'

// The app's sidebar, held in place over a scrolling screen: the same image, cut to its left edge.
function PinnedNav({ image, visible = true }: { image: StoryImage; visible?: boolean }) {
  if (!image.nav) return null
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 block h-full overflow-hidden"
      style={{ width: pctW(image.nav), opacity: visible ? 1 : 0, transition: 'opacity 500ms ease' }}
    >
      <img className="block h-auto max-w-none" style={{ width: `${(VW / image.nav) * 100}%` }} src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
    </span>
  )
}

// A tall screen in a window: it rests at the top, scrolls down slowly, rests, and scrolls back.
// Hovering pauses it.
export function ScrollShot({ image }: { image: StoryImage }) {
  const box = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const anim = useRef<Animation | null>(null)
  const { on, still } = useOnScreen(box)

  useEffect(() => {
    const node = img.current
    if (!node || still) return
    const d = `translateY(-${(shiftOf(image) * 100).toFixed(2)}%)`
    const move = scrollMs(image)
    const a = node.animate(
      [
        { transform: 'translateY(0)', offset: 0 },
        { transform: 'translateY(0)', offset: 0.12, easing: EASE },
        { transform: d, offset: 0.62 },
        { transform: d, offset: 0.74, easing: EASE },
        { transform: 'translateY(0)', offset: 0.94 },
        { transform: 'translateY(0)', offset: 1 },
      ],
      { duration: move * 2, iterations: Infinity },
    )
    a.pause()
    anim.current = a
    return () => a.cancel()
  }, [image, still])

  useEffect(() => {
    const a = anim.current
    if (!a) return
    if (on) a.play()
    else a.pause()
  }, [on])

  return (
    <div
      ref={box}
      className={`${WINDOW} ${still ? 'overflow-y-auto' : ''}`}
      onPointerEnter={() => anim.current?.pause()}
      onPointerLeave={() => on && anim.current?.play()}
    >
      <img
        ref={img}
        className="absolute top-0 left-0 block h-auto w-full will-change-transform"
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        style={still ? { position: 'relative' } : undefined}
      />
      {!still && <PinnedNav image={image} />}
    </div>
  )
}

// One interaction, played with a cursor: it moves to the target, clicks, the target is highlighted,
// and the next screen fades in. A tall screen without a click scrolls through before the loop restarts.
export function FlowShot({ steps, label }: { steps: FlowStep[]; label: string }) {
  const box = useRef<HTMLDivElement>(null)
  const { on, still } = useOnScreen(box)
  const [idx, setIdx] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [cur, setCur] = useState<[number, number]>([1300, 820])
  const [moving, setMoving] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [hl, setHl] = useState<Rect | null>(null)
  const [pt, setPt] = useState<Rect | null>(null)

  useEffect(() => {
    if (!on || still) return
    let dead = false
    const wait = (ms: number) =>
      new Promise<void>((res, rej) => setTimeout(() => (dead ? rej(new Error('stop')) : res()), ms))
    const run = async () => {
      for (;;) {
        for (let i = 0; i < steps.length; i++) {
          const s = steps[i]
          setIdx(i)
          setScrolled(false)
          await wait(1100)
          if (s.point) {
            setPt(s.point)
            await wait(2000)
            setPt(null)
            await wait(250)
          }
          if (s.click) {
            setMoving(true)
            setCur(s.click.at)
            await wait(850)
            setMoving(false)
            setClicking(true)
            setHl(s.click.hl)
            await wait(500)
            setClicking(false)
            await wait(150)
            setHl(null)
          } else if (shiftOf(s.image) > 0.02) {
            setMoving(true)
            setCur([1300, 820])
            setScrolled(true)
            await wait(scrollMs(s.image) + 1400)
            setMoving(false)
            setScrolled(false)
            await wait(1500)
          } else {
            await wait(2200)
          }
        }
        setMoving(true)
        setCur([1300, 820])
        await wait(300)
        setMoving(false)
      }
    }
    run().catch(() => {})
    return () => {
      dead = true
    }
  }, [on, still, steps])

  if (still) {
    const last = steps[steps.length - 1].image
    return (
      <div ref={box} className={`${WINDOW} overflow-y-auto`}>
        <img className="block h-auto w-full" src={last.src} alt={last.alt} width={last.width} height={last.height} loading="lazy" decoding="async" />
      </div>
    )
  }

  return (
    <div ref={box} className={WINDOW} role="img" aria-label={label}>
      {steps.map((s, i) => {
        const active = i === idx
        const down = active && scrolled
        return (
          <img
            key={s.image.src}
            className="absolute top-0 left-0 block h-auto w-full"
            style={{
              opacity: active ? 1 : 0,
              transform: `translateY(-${down ? (shiftOf(s.image) * 100).toFixed(2) : 0}%)`,
              transition: `opacity 500ms ease, transform ${down ? scrollMs(s.image) : 1200}ms ${EASE}`,
            }}
            src={s.image.src}
            alt=""
            width={s.image.width}
            height={s.image.height}
            loading="lazy"
            decoding="async"
          />
        )
      })}
      {steps.map((s, i) => (
        <PinnedNav key={s.image.src} image={s.image} visible={i === idx} />
      ))}

      {pt && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute rounded-[12px] ring-[3px] ring-[#F5B83D] shadow-[0_0_0_9999px_rgba(0,0,0,0.28)] transition-opacity duration-300"
          style={{ left: pctW(pt[0]), top: pctH(pt[1]), width: pctW(pt[2]), height: pctH(pt[3]) }}
        />
      )}

      {steps[idx].note && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[3%] left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/95 px-[1.4%] py-[0.7%] text-[clamp(10px,1.15vw,15px)] leading-[1.3] font-semibold whitespace-nowrap text-[#111] shadow-[0_6px_20px_rgba(0,0,0,0.25)]"
        >
          {steps[idx].note}
        </span>
      )}

      {hl && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute rounded-[10px] bg-[#4F86E8]/15 ring-2 ring-[#4F86E8]"
          style={{ left: pctW(hl[0]), top: pctH(hl[1]), width: pctW(hl[2]), height: pctH(hl[3]) }}
        />
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute z-10 block w-[2.2%] min-w-[14px]"
        style={{
          left: pctW(cur[0]),
          top: pctH(cur[1]),
          transition: moving ? 'left 800ms cubic-bezier(0.16,1,0.3,1), top 800ms cubic-bezier(0.16,1,0.3,1)' : 'none',
        }}
      >
        <span
          className="absolute top-0 left-0 size-[260%] rounded-full bg-[#4F86E8]/35 transition-[transform,opacity] duration-500"
          style={{ transform: `translate(-50%,-50%) scale(${clicking ? 1 : 0.2})`, opacity: clicking ? 1 : 0 }}
        />
        <svg
          viewBox="0 0 24 24"
          className="relative block h-auto w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
          style={{ transform: `scale(${clicking ? 0.85 : 1})`, transition: 'transform 150ms ease' }}
        >
          <path d="M3 2l16 9.5-7 1.6-3.6 6.9z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  )
}
