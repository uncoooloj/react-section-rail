# react-section-rail

Cursor-style left tick rail for in-page section navigation in React.

Give long pages a fixed left rail of ticks. Hover a tick to preview the section. Click to scroll the target into view. Active tick follows scroll position.

## Install

From GitHub (recommended until npm publish):

```bash
npm install github:uncoooloj/react-section-rail
```

Or add to `package.json`:

```json
"react-section-rail": "github:uncoooloj/react-section-rail"
```

Peer dependencies: `react` and `react-dom` 18+.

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

Each `items[].id` must match an element `id` in the page.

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
<SectionRail
  items={items}
  resolveTarget={(id) => {
    if (id === "top") return document.querySelector(".hero")
    return document.getElementById(id)
  }}
/>
```

## Theming

Override CSS variables on `.section-rail`:

```css
.section-rail {
  --section-rail-ink: #111111;
  --section-rail-muted: #737373;
  --section-rail-faint: #a3a3a3;
  --section-rail-popover-bg: #2b2b2b;
}
```

## Behavior

- Scroll spy highlights the active tick while scrolling.
- Click scrolls smoothly to the target (respects `prefers-reduced-motion`).
- Hash links update on click (`#section-id`).
- Hover shows a preview card with title, detail, and optional chips.

## License

MIT
