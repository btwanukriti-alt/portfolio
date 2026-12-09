'use client'

import { useEffect, useState } from 'react'

// Sticky section menu for the College ERP case study. Desktop only: on narrower screens the
// page reads top to bottom without it. The active item follows the section in view.
export default function ErpSideNav({ items }: { items: [string, string][] }) {
  const [active, setActive] = useState(items[0]?.[0])

  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (seen[0]) setActive(seen[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  return (
    <nav aria-label="Sections" className="sticky top-[120px]">
      <ul className="m-0 grid list-none gap-3 p-0">
        {items.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`relative block pl-4 text-[14px] leading-[1.3] no-underline transition-colors duration-200 hover:text-ink focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                active === id ? 'font-semibold text-[var(--c-accent)]' : 'text-muted'
              }`}
            >
              {active === id && <span aria-hidden="true" className="absolute top-1/2 left-0 size-1.5 -translate-y-1/2 rounded-full bg-[var(--c-accent)]" />}
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
