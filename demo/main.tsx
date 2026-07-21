import { StrictMode, useState } from "react"
import { createRoot } from "react-dom/client"

import { SectionRail, type SectionRailItem } from "../src"
import "../src/styles.css"
import "./styles.css"

const items: SectionRailItem[] = [
  { id: "intro", label: "A quieter table of contents", detail: "The idea and the interaction.", kind: "section" },
  { id: "orientation", label: "Orientation", detail: "Keep your place on a long page.", chips: ["scroll spy"], kind: "item" },
  { id: "previews", label: "Previews", detail: "Reveal useful context without taking permanent space.", chips: ["hover", "focus"], kind: "item" },
  { id: "integration", label: "Integration", detail: "IDs in, accessible navigation out.", chips: ["React", "TypeScript"], kind: "section" },
  { id: "finish", label: "Where it fits", detail: "Documentation, portfolios, and product narratives.", kind: "section" },
]

function resolveTarget(id: string) {
  if (id === "intro") return document.querySelector<HTMLElement>(".demo-hero")
  return document.getElementById(id)
}

function App() {
  const [dark, setDark] = useState(false)

  return (
    <div className={dark ? "demo is-dark" : "demo"}>
      <SectionRail items={items} resolveTarget={resolveTarget} />
      <header className="demo-header" id="top">
        <a href="#top">react-section-rail</a>
        <button type="button" onClick={() => setDark((current) => !current)}>
          {dark ? "Light theme" : "Dark theme"}
        </button>
      </header>
      <main>
        <section className="demo-hero">
          <p className="eyebrow">Codex-inspired · React component</p>
          <h1>A table of contents that stays out of the way.</h1>
          <p>
            Follow the ticks on the left. Hover or focus one for context, then select it to move through the page.
          </p>
        </section>

        <section id="orientation">
          <p className="section-number">01</p>
          <h2>Know where you are without adding another sidebar.</h2>
          <p>
            The active mark follows the reading position. Sections and nested items can use different tick lengths, so the
            page keeps a hierarchy without turning navigation into the loudest object on screen.
          </p>
        </section>

        <section id="previews">
          <p className="section-number">02</p>
          <h2>Reveal the label only when it becomes useful.</h2>
          <p>
            Preview cards can carry a title, a short explanation, and compact tags. Keyboard focus receives the same
            information and visible treatment as pointer hover.
          </p>
        </section>

        <section id="integration">
          <p className="section-number">03</p>
          <h2>Bring your own content structure.</h2>
          <p>
            Pass a list of IDs and labels. For unusual layouts, a custom resolver can map a logical rail ID to any element—even
            when that element has a different DOM ID, as this demo does for its introduction.
          </p>
          <pre><code>{`<SectionRail items={items} resolveTarget={resolveTarget} />`}</code></pre>
        </section>

        <section id="finish">
          <p className="section-number">04</p>
          <h2>Made for pages with a story to move through.</h2>
          <p>
            It works best on documentation, portfolios, changelogs, case studies, and product narratives—places where a
            conventional table of contents is useful but visually expensive.
          </p>
          <a className="repo-link" href="https://github.com/uncoooloj/react-section-rail">
            View the repository →
          </a>
        </section>
      </main>
    </div>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
