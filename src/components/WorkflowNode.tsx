import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { MessageCircleQuestion } from 'lucide-react'
import type { WorkflowNodeData } from '../types'

interface WorkflowNodeProps {
  node: WorkflowNodeData
  isFirst: boolean
}

/**
 * A single question node rendered as a white card.
 *
 * Structure:
 *   <div wrapper>          ← ref for scrollIntoView; static layout box
 *     <motion.div card>    ← animates y:20→0 on entrance
 *     <div circle>         ← output handle, anchored to wrapper bottom
 *
 * The bottom handle circle is ALWAYS rendered (not conditional on isLast)
 * so it never gets destroyed/recreated when new nodes are added.
 * It lives outside the motion.div so Framer Motion's transforms don't
 * affect its position — it stays pinned from the first frame.
 */
const WorkflowNode = forwardRef<HTMLDivElement, WorkflowNodeProps>(
  ({ node, isFirst }, ref) => {
    return (
      // Animated wrapper — ref target for scrollIntoView, circle anchor
      <motion.div
        ref={ref}
        className="relative w-[295px]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: isFirst ? 0 : 0.45 }}
      >

        {/* ── Top input handle ─────────────────────────────────── */}
        <div
          aria-hidden="true"
          className="
            absolute top-0 left-1/2
            -translate-x-1/2 -translate-y-1/2
            w-3 h-3 rounded-full
            bg-white border-2 border-accent
          "
        />

        {/* ── Card ──────────────────────────────────────────────── */}
        <div
          tabIndex={0}
          role="article"
          aria-labelledby={`node-title-${node.id}`}
          aria-describedby={`node-body-${node.id}`}
          className="
            bg-white
            border border-border
            rounded-node
            shadow-node
            flex flex-col
            hover:shadow-[0px_4px_12px_0px_rgba(0,0,0,0.12),0px_2px_4px_-1px_rgba(0,0,0,0.08)]
            transition-shadow duration-200
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-accent
            focus-visible:ring-offset-2
          "
        >
          {/* ── Card Header ───────────────────────────────────── */}
          <div className="flex items-center gap-3 px-3 pt-3 pb-3 border-b border-border">
            <MessageCircleQuestion
              size={24}
              className="shrink-0 text-foreground"
              aria-hidden="true"
            />

            <h3
              id={`node-title-${node.id}`}
              className="flex-1 text-base font-semibold text-foreground leading-none"
            >
              Question #{node.order}
            </h3>

            {isFirst && (
              <span
                className="
                  text-xs font-semibold
                  text-secondary-foreground
                  bg-secondary
                  border border-transparent
                  rounded-md
                  px-2 py-0.5
                  leading-4
                  shrink-0
                "
                aria-label="Starting node"
              >
                Start
              </span>
            )}
          </div>

          {/* ── Card Body ─────────────────────────────────────── */}
          <div className="px-3 pt-3 pb-6">
            <p id={`node-body-${node.id}`} className="text-sm font-normal text-primary leading-5">
              {node.question}
            </p>
          </div>
        </div>

        {/* ── Bottom output handle ─────────────────────────────── */}
        <div
          aria-hidden="true"
          className="
            absolute bottom-0 left-1/2
            -translate-x-1/2 translate-y-1/2
            w-3 h-3 rounded-full
            bg-white border-2 border-accent
          "
        />
      </motion.div>
    )
  },
)

WorkflowNode.displayName = 'WorkflowNode'

export default WorkflowNode
