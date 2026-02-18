import { useId } from 'react'
import { motion } from 'framer-motion'

/**
 * Animated vertical connection line between two workflow nodes.
 *
 * Visual anatomy (from Figma screenshot):
 *  - Solid 2px purple vertical line  (starts below the previous node's handle)
 *  - Down-pointing arrowhead
 *  - Small hollow circle at the bottom (input handle of the next node)
 *
 * Note: the top output handle is part of WorkflowNode (always rendered
 * at the bottom of every card). This connector just bridges the gap.
 *
 * Color: #A500DD  (purple accent from Figma)
 * Height: 56px
 */

const ACCENT = '#A500DD'
const LINE_WIDTH = 2
// Total height of the connector SVG
const HEIGHT = 99

export default function ConnectionLine() {
  const clipId = `reveal-clip-${useId()}`
  return (
    <div
      className="relative z-10 flex justify-center"
      // Not interactive — hide from assistive tech
      aria-hidden="true"
    >
      <svg
        width={12}
        height={HEIGHT}
        viewBox={`0 0 12 ${HEIGHT}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* ── Clip-path that reveals top → bottom ────────────── */}
        <defs>
          <clipPath id={clipId}>
            <motion.rect
              x={0}
              y={0}
              width={12}
              initial={{ height: 0 }}
              animate={{ height: HEIGHT }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.1 }}
            />
          </clipPath>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          {/* Vertical line */}
          <line
            x1={6}
            y1={6}
            x2={6}
            y2={HEIGHT - 15}
            stroke={ACCENT}
            strokeWidth={LINE_WIDTH}
          />

          {/* Arrowhead */}
          <path
            d={`M 0 ${HEIGHT - 18} L 6 ${HEIGHT - 8} L 12 ${HEIGHT - 18} Z`}
            fill={ACCENT}
          />
        </g>

      </svg>
    </div>
  )
}
