'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from 'react'
import type { StoryImage } from '@/data/collegeErpStory'

// A tall app screen in a window the viewer scrolls, like the real app: the sidebar (and a sticky
// footer, when the screen has one) stay pinned while the content scrolls under them. A round knob on
// the right is easy to grab and drag; wheel and touch scroll too.
// Pinned parts are drawn from the same image with background crops, so no extra files are needed.
// Sizes are in the screen's own pixels (1440 wide).
export type Pins = { nav?: number; navBottom?: number; footer?: number }

const W = 1440
const pct = (v: number) => `${((v / W) * 100).toFixed(4)}%`

export default function ScrollFrame({ image, pins = {} }: { image: StoryImage; pins?: Pins }) {
  const { nav = 248, navBottom = 220, footer = 0 } = pins
  const box = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0) // 0..1 scroll progress
  const [dragging, setDragging] = useState(false)

  const onScroll = useCallback(() => {
    const el = box.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    setP(max > 0 ? el.scrollTop / max : 0)
  }, [])

  useEffect(() => {
    onScroll()
  }, [onScroll])

  const seek = (clientY: number) => {
    const el = box.current
    const t = track.current
    if (!el || !t) return
    const r = t.getBoundingClientRect()
    const f = Math.min(1, Math.max(0, (clientY - r.top) / r.height))
    el.scrollTop = f * (el.scrollHeight - el.clientHeight)
  }

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    seek(e.clientY)
  }
  const move = (e: RPointerEvent<HTMLDivElement>) => dragging && seek(e.clientY)
  const up = () => setDragging(false)

  const bg = (pos: string, size: string): CSSProperties => ({
    backgroundImage: `url(${image.src})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: pos,
    backgroundSize: size,
  })

  return (
    <div className="relative aspect-[1440/900] w-full overflow-hidden rounded-[clamp(8px,1vw,14px)] bg-[#F4F6FA] shadow-[0_20px_60px_rgba(4,10,30,0.35)]">
      <div
        ref={box}
        data-lenis-prevent
        tabIndex={0}
        onScroll={onScroll}
        aria-label={`${image.alt}. Scroll to see the full screen.`}
        className="absolute inset-0 overflow-y-auto overscroll-contain"
        style={{ scrollbarWidth: 'none' }}
      >
        <img className="block h-auto w-full" src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" draggable={false} />
      </div>

      {/* Pinned sidebar: top part (logo and menu) and bottom part (card and user). */}
      {nav > 0 && (
      <div aria-hidden className="pointer-events-none absolute top-0 bottom-0 left-0" style={{ width: pct(nav) }}>
        <div className="absolute inset-0" style={bg('left top', `${((W / nav) * 100).toFixed(3)}% auto`)} />
        {navBottom > 0 && (
          <div className="absolute inset-x-0 bottom-0" style={{ aspectRatio: `${nav} / ${navBottom}`, ...bg('left bottom', `${((W / nav) * 100).toFixed(3)}% auto`) }} />
        )}
      </div>
      )}

      {/* Pinned sticky footer, for forms. */}
      {footer > 0 && (
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 bottom-0"
          style={{ left: pct(nav), aspectRatio: `${W - nav} / ${footer}`, ...bg('right bottom', `${((W / (W - nav)) * 100).toFixed(3)}% auto`) }}
        />
      )}

      {/* Scroll track with a round knob to drag. */}
      <div
        ref={track}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        data-scroll-knob
        style={{ position: 'absolute', top: 20, bottom: 20, right: 8, width: 32, cursor: 'ns-resize', touchAction: 'none', userSelect: 'none' }}
      >
        <span style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 3, transform: 'translateX(-50%)', borderRadius: 999, background: 'rgba(16,24,40,0.14)' }} />
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: `${p * 100}%`,
            width: 32,
            height: 32,
            transform: 'translate(-50%, -50%)',
            display: 'grid',
            placeItems: 'center',
            borderRadius: 999,
            background: 'var(--c-accent)',
            color: '#fff',
            fontSize: 13,
            lineHeight: 1,
            boxShadow: '0 4px 14px rgba(4,10,30,0.3)',
          }}
        >
          ↕
        </span>
      </div>
    </div>
  )
}
