import { act, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { SectionRail } from "./SectionRail"

type ObserverCallback = ConstructorParameters<typeof IntersectionObserver>[0]

class IntersectionObserverMock {
  static instances: IntersectionObserverMock[] = []

  readonly observed = new Set<Element>()

  constructor(private readonly callback: ObserverCallback) {
    IntersectionObserverMock.instances.push(this)
  }

  observe = vi.fn((element: Element) => this.observed.add(element))
  unobserve = vi.fn((element: Element) => this.observed.delete(element))
  disconnect = vi.fn(() => this.observed.clear())
  takeRecords = vi.fn(() => [])

  trigger(target: Element, isIntersecting = true, top = 0) {
    this.callback(
      [
        {
          target,
          isIntersecting,
          boundingClientRect: { top },
        } as IntersectionObserverEntry,
      ],
      this as unknown as IntersectionObserver,
    )
  }
}

const items = [
  { id: "intro", label: "Intro", kind: "section" as const },
  { id: "details", label: "Details", detail: "The useful specifics." },
]

describe("SectionRail", () => {
  const scrollIntoView = vi.fn()

  beforeEach(() => {
    IntersectionObserverMock.instances = []
    vi.stubGlobal("IntersectionObserver", IntersectionObserverMock)
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: scrollIntoView,
    })
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: false }),
    })
    window.history.replaceState(null, "", "/")
    document.body.innerHTML = '<section id="intro"></section><section id="details"></section>'
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    scrollIntoView.mockReset()
  })

  it("does not render below the configured minimum", () => {
    const { container } = render(<SectionRail items={[items[0]]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it("scrolls, activates, and writes an encoded hash when clicked", async () => {
    const user = userEvent.setup()
    render(<SectionRail items={[items[0], { id: "API usage", label: "API usage" }]} />)
    const target = document.createElement("section")
    target.id = "API usage"
    document.body.append(target)

    await user.click(screen.getByRole("link", { name: "API usage" }))

    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    })
    expect(window.location.hash).toBe("#API%20usage")
    expect(screen.getByRole("link", { name: "API usage" })).toHaveAttribute("aria-current", "location")
  })

  it("tracks an item when its custom target has a different id", () => {
    const hero = document.createElement("section")
    hero.id = "visual-hero"
    document.body.append(hero)
    const resolveTarget = (id: string) => (id === "intro" ? hero : document.getElementById(id))
    render(<SectionRail items={[items[1], items[0]]} resolveTarget={resolveTarget} />)

    const observer = IntersectionObserverMock.instances[0]
    expect(observer.observed).toContain(hero)
    expect(screen.getByRole("link", { name: "Details" })).toHaveAttribute("aria-current", "location")

    act(() => observer.trigger(hero))

    expect(screen.getByRole("link", { name: "Intro" })).toHaveAttribute("aria-current", "location")
  })

  it("updates from a decoded hash even without IntersectionObserver", () => {
    vi.stubGlobal("IntersectionObserver", undefined)
    render(<SectionRail items={[items[0], { id: "API usage", label: "API usage" }]} />)

    act(() => {
      window.history.replaceState(null, "", "#API%20usage")
      window.dispatchEvent(new PopStateEvent("popstate"))
    })

    expect(screen.getByRole("link", { name: "API usage" })).toHaveAttribute("aria-current", "location")
  })

  it("uses instant scrolling when reduced motion is preferred", async () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: true }),
    })
    const user = userEvent.setup()
    render(<SectionRail items={items} />)

    await user.click(screen.getByRole("link", { name: "Details" }))

    expect(scrollIntoView).toHaveBeenLastCalledWith({
      behavior: "auto",
      block: "center",
      inline: "nearest",
    })
  })

  it("leaves the URL unchanged when a target is missing", () => {
    render(<SectionRail items={[items[0], { id: "missing", label: "Missing" }]} />)

    fireEvent.click(screen.getByRole("link", { name: "Missing" }))

    expect(window.location.hash).toBe("")
    expect(scrollIntoView).not.toHaveBeenCalled()
  })
})
