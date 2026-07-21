export type SectionRailKind = "section" | "item"

export type SectionRailItem = {
  /** Must match an element id in the page. */
  id: string
  label: string
  detail?: string
  chips?: string[]
  /** Section headings render a slightly longer tick than nested items. */
  kind?: SectionRailKind
}

export type SectionRailScrollBlock = ScrollLogicalPosition

export type SectionRailProps = {
  /** Rail entry ids must be unique. */
  items: SectionRailItem[]
  /** Accessible name for the navigation landmark. */
  ariaLabel?: string
  /** Resolve a scroll target from an item id. Defaults to document.getElementById. */
  resolveTarget?: (id: string) => HTMLElement | null
  /** Where clicked items land in the viewport. Default: center. */
  scrollBlock?: SectionRailScrollBlock
  /** Minimum item count before the rail renders. Default: 2. */
  minItems?: number
  className?: string
}
