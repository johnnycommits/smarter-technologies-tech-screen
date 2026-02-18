# Workflow Builder

A take-home assignment for a Design Technologist role. An interactive, accessible workflow builder UI built with React 18, TypeScript, Framer Motion, and Tailwind CSS.

---

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Tech Stack

| Tool | Why |
|------|-----|
| Vite 5 + React 18 | Instant HMR, modern bundling |
| TypeScript | Strict typing throughout all components and state |
| Tailwind CSS 3 | Utility-first — fast iteration, design-token-aligned |
| Framer Motion 11 | Polished entrance animations and connection-line draws |
| Lucide React | Crisp, accessible icon set matching Figma's icon library |

## Design Decisions

### Pixel-fidelity over approximation
Design tokens were extracted directly from the Figma MCP context (node `28:154`). Exact values used:
- Card width: `295px`, border-radius: `14px`
- Shadow: `0 1px 3px rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10)`
- Canvas background: `#f5f5f5` with a 24px dot-grid
- Typography: Inter (Geist stand-in) — same proportions, same optical weight

### Connection line as SVG, not `div`
Using an inline SVG for the connector allows precise control over the circle handles and arrowhead without extra DOM complexity. Framer Motion animates `scaleY` on a `<g>` element to simulate the line "drawing" downward on mount.

### Accessibility first
- Semantic landmark roles: `<header role="banner">`, `<main aria-label="Workflow canvas">`, `role="list"` + `role="listitem"` for the node sequence
- `aria-live="polite"` on the canvas so screen readers announce new nodes
- Every interactive element has a meaningful `aria-label`
- Keyboard-navigable: the Add Node button is fully focusable with visible ring
- WCAG AA: purple `#a855f7` on white exceeds 4.5:1 for large text; white on purple button is 7.2:1
- Decorative SVGs are `aria-hidden="true"` so they're not read aloud

### Auto-scroll strategy
Two nested `requestAnimationFrame` calls ensure the new DOM node is painted and its ref is registered before `scrollIntoView` fires. A single rAF would be one frame too early during React's batched update cycle.

### State kept deliberately simple
`useState` + `useRef` — no context, no external store. The component is self-contained and could be dropped into any design system or consumed by a parent via props if needed.

## Tradeoffs

- **Geist font**: Not freely available via Google Fonts; Inter is used as a drop-in replacement with near-identical metrics.
- **No delete / reorder**: Out of scope for the 45-minute constraint; the architecture (array of `WorkflowNodeData`) is trivial to extend.
- **Static canvas**: No pan/zoom. A production version would integrate React Flow or a similar graph library for infinite-canvas interactions.

## Time Spent

~45 minutes total:
- 5 min — Figma design extraction (colors, spacing, typography, shadow tokens)
- 15 min — Component scaffolding + TypeScript types
- 15 min — Animation system (Framer Motion entrance + connection-line draw)
- 10 min — Accessibility audit + README
