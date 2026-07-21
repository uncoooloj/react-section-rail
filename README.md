# react-section-rail

Codex-inspired section navigation rail for React.

Give long pages a fixed left rail of ticks. Hover a tick to preview the section. Click to scroll the target into view. Active tick follows scroll position.

This is an independent project inspired by the section navigation interaction in Codex. It is not affiliated with or endorsed by OpenAI.

## Install

From GitHub (recommended until npm publish):

```bash
npm install github:uncoooloj/react-section-rail
```

Or add to `package.json`:

```json
"react-section-rail": "github:uncoooloj/react-section-rail"
```

Peer dependency: `react` 18+.

## Try the demo

```bash
git clone https://github.com/uncoooloj/react-section-rail.git
cd react-section-rail
npm install
npm run demo
```

Open `http://127.0.0.1:5173`. The demo includes long-form scrolling, hover and keyboard previews, a custom target resolver, and light/dark themes.

## Quick start

```tsx
import { SectionRail } from "react-section-rail"
import "react-section-rail/styles.css"

const items = [
  { id: "intro", label: "Intro", detail: "What this page is about.", kind: "section" },
  { id: "feature-a", label: "Feature A", detail: "First capability.", chips: ["api"], kind: "item" },
  { id: "feature-b", label: "Feature B", detail: "Second capability.", chips: ["ui"], kind: "item" },
  { id: "contact", label: "Contact", detail: "How to reach us.", kind: "section" },
]

export function Page() {
  return (
    <>
      <SectionRail items={items} />
      <main>
        <section id="intro">...</section>
        <section id="feature-a">...</section>
        <section id="feature-b">...</section>
        <section id="contact">...</section>
      </main>
    </>
  )
}
```

By default, each `items[].id` must match an element `id` in the page. Use `resolveTarget` when the logical rail id and DOM id differ.

Define `items` outside the component or memoize it when it is derived. A stable array avoids reconnecting the scroll observer on unrelated parent renders.

## API

### `SectionRail`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `SectionRailItem[]` | required | Rail entries |
| `ariaLabel` | `string` | `"Page sections"` | Accessible nav label |
| `resolveTarget` | `(id) => HTMLElement \| null` | `document.getElementById` | Custom target lookup |
| `scrollBlock` | `ScrollLogicalPosition` | `"center"` | Viewport alignment on click |
| `minItems` | `number` | `2` | Hide rail below this count |
| `className` | `string` | — | Extra class on `<nav>` |

### `SectionRailItem`

```ts
type SectionRailItem = {
  id: string
  label: string
  detail?: string
  chips?: string[]
  kind?: "section" | "item"
}
```

- `kind: "section"` renders a longer tick for headings.
- `kind: "item"` renders a shorter tick for nested content.

## Custom target lookup

Use this when an id does not map cleanly to `getElementById`:

```tsx
function resolveTarget(id: string) {
  if (id === "top") return document.querySelector<HTMLElement>(".hero")
  return document.getElementById(id)
}

<SectionRail
  items={items}
  resolveTarget={resolveTarget}
/>
```

Keep `resolveTarget` stable by defining it outside the component or wrapping it in `useCallback`. The resolved element may have a different DOM `id`; active-section tracking still uses the rail item's logical `id`.

## Theming

Override CSS variables on `.section-rail`:

```css
.section-rail {
  --section-rail-ink: #111111;
  --section-rail-muted: #737373;
  --section-rail-faint: #a3a3a3;
  --section-rail-popover-bg: #2b2b2b;
  --section-rail-edge-offset: 0.4rem;
  --section-rail-height: min(78vh, 32rem);
  --section-rail-hit-width: 2.75rem;
  --section-rail-z-index: 30;
}
```

The wider hit target is transparent—the visible marks stay compact. On devices without hover, preview cards are hidden while the anchors remain available.

## Behavior

- Scroll spy highlights the active tick while scrolling.
- Click scrolls smoothly to the target (respects `prefers-reduced-motion`).
- Hash links update on click (`#section-id`).
- Hover shows a preview card with title, detail, and optional chips.

## License

MIT
