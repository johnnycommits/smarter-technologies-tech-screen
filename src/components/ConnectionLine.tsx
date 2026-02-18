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
 * Color: #a855f7  (purple accent visible in the Figma screenshot)
 * Height: 56px
 */

const ACCENT = '#a855f7'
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
            d={`M 3 ${HEIGHT - 15} L 6 ${HEIGHT - 9} L 9 ${HEIGHT - 15}`}
            stroke={ACCENT}
            strokeWidth={LINE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </motion.g>

        {/* ── Bottom handle circle ───────────────────────────── */}
        {/* Matches the node's output handle: 12px total (r=5 + 2px stroke).
            Centered at the SVG bottom edge so it overlaps the next node's
            top, mirroring how the output handle overlaps the card bottom. */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, delay: 0.42, type: 'spring', stiffness: 300, damping: 20 }}
          style={{ transformOrigin: `6px ${HEIGHT}px` }}
        >
          <circle
            cx={6}
            cy={HEIGHT}
            r={5}
            stroke={ACCENT}
            strokeWidth={LINE_WIDTH}
            fill="white"
          />
        </motion.g>
      </svg>
    </div>
  )
}
