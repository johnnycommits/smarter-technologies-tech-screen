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
const HEIGHT = 56

export default function ConnectionLine() {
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
        {/* ── Animated vertical line ─────────────────────────── */}
        {/* No top circle — the previous node's bottom handle serves as
            the output handle. The line starts from the very top of this
            SVG (which sits directly below that circle). */}
        <motion.g
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut', delay: 0.1 }}
          style={{ transformOrigin: '6px 0px' }}
        >
          <line
            x1={6}
            y1={6}
            x2={6}
            y2={HEIGHT - 15}
            stroke={ACCENT}
            strokeWidth={LINE_WIDTH}
          />
        </motion.g>

        {/* ── Arrowhead (drawn after line) ───────────────────── */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.38 }}
        >
          <path
            d={`M 0 ${HEIGHT - 18} L 6 ${HEIGHT - 8} L 12 ${HEIGHT - 18} Z`}
            fill={ACCENT}
          />
        </motion.g>

      </svg>
    </div>
  )
}
