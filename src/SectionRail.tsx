"use client"

import { useEffect, useState } from "react"

import type { SectionRailProps } from "./types"

function defaultResolveTarget(id: string) {
  return document.getElementById(id)
}

export function SectionRail({
  items,
  ariaLabel = "Page sections",
  resolveTarget = defaultResolveTarget,
  scrollBlock = "center",
  minItems = 2,
  className,
}: SectionRailProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "")
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    if (!items.length || !("IntersectionObserver" in window)) return

    const nodes = items
      .map((item) => resolveTarget(item.id))
      .filter((node): node is HTMLElement => Boolean(node))

    if (!nodes.length) return

    const setFromHash = () => {
      const hash = window.location.hash.slice(1)
      if (hash && items.some((item) => item.id === hash)) setActiveId(hash)
    }
    setFromHash()

    const hash = window.location.hash.slice(1)
    if (hash && items.some((item) => item.id === hash)) {
      const target = resolveTarget(hash)
      target?.scrollIntoView({ behavior: "auto", block: scrollBlock, inline: "nearest" })
    }

    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (!visible.length) {
          if (window.scrollY < 80) setActiveId(items[0].id)
          return
        }
        const top = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (top?.target.id) setActiveId(top.target.id)
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 },
    )

    nodes.forEach((node) => spy.observe(node))
    window.addEventListener("hashchange", setFromHash)

    return () => {
      spy.disconnect()
      window.removeEventListener("hashchange", setFromHash)
    }
  }, [items, resolveTarget, scrollBlock])

  if (items.length < minItems) return null

  const scrollToTarget = (id: string) => {
    const target = resolveTarget(id)
    if (!target) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    target.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: scrollBlock,
      inline: "nearest",
    })
    setActiveId(id)
    history.pushState(null, "", `#${id}`)
  }

  return (
    <nav
      className={["section-rail", className].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
      onMouseLeave={() => setHoveredId(null)}
    >
      {items.map((item) => {
        const active = activeId === item.id
        const hovered = hoveredId === item.id

        return (
          <a
            key={item.id}
            className={[
              "section-rail__tick",
              "is-anchor",
              item.kind === "section" ? "is-section" : "is-item",
              active ? "is-active" : "",
              hovered ? "is-hovered" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            href={`#${item.id}`}
            aria-label={item.label}
            aria-current={active ? "true" : undefined}
            onClick={(event) => {
              event.preventDefault()
              scrollToTarget(item.id)
            }}
            onMouseEnter={() => setHoveredId(item.id)}
            onFocus={() => setHoveredId(item.id)}
            onBlur={() => setHoveredId((current) => (current === item.id ? null : current))}
          >
            <span className="section-rail__mark" aria-hidden="true" />
            <span className="section-rail__popover" aria-hidden="true">
              <span className="section-rail__popover-title">{item.label}</span>
              {item.detail ? <span className="section-rail__popover-body">{item.detail}</span> : null}
              {item.chips?.length ? (
                <span className="section-rail__popover-chips">
                  {item.chips.map((chip) => (
                    <span className="section-rail__chip" key={chip}>
                      <span className="section-rail__chip-icon" aria-hidden="true">
                        {"</>"}
                      </span>
                      {chip}
                    </span>
                  ))}
                </span>
              ) : null}
            </span>
          </a>
        )
      })}
    </nav>
  )
}
