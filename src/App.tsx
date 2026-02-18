import { useState, useRef, useCallback, useId } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import WorkflowNode from './components/WorkflowNode'
import ConnectionLine from './components/ConnectionLine'
import type { WorkflowNodeData } from './types'

// ── Predefined questions ────────────────────────────────────────────────────
const QUESTIONS = [
  'What percentage does the plan cover for co-insurance on diagnostic lab services?',
  'What is the annual deductible for in-network providers?',
  'Does the plan require prior authorization for specialist visits?',
  'What is the out-of-pocket maximum for the calendar year?',
  'Are telehealth services covered under this plan?',
] as const

// ── Initial state — one node pre-populated so the canvas isn't empty ────────
function createInitialNodes(): WorkflowNodeData[] {
  return [
    {
      id: 'node-initial',
      question: QUESTIONS[0],
      order: 1,
    },
  ]
}

export default function App() {
  // Stable ID prefix for ARIA — survives re-renders
  const uid = useId()

  const [nodes, setNodes] = useState<WorkflowNodeData[]>(createInitialNodes)

  // Ref map: nodeId → DOM element; used for auto-scroll to new nodes
  const nodeRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  // Track a monotonically increasing counter so IDs are always unique.
  // Starts at nodes.length (1) so the first added node gets order = 2.
  const counterRef = useRef(nodes.length)

  const allQuestionsUsed = nodes.length >= QUESTIONS.length

  const handleAddNode = useCallback(() => {
    const newOrder = counterRef.current + 1
    if (newOrder > QUESTIONS.length) return
    counterRef.current = newOrder

    const questionIndex = newOrder - 1
    const newNode: WorkflowNodeData = {
      id: `${uid}-node-${newOrder}`,
      question: QUESTIONS[questionIndex],
      order: newOrder,
    }

    setNodes((prev) => [...prev, newNode])

    // Auto-scroll to the new node after React paints it.
    // requestAnimationFrame gives the DOM one frame to attach the new element.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = nodeRefs.current.get(newNode.id)
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      })
    })
  }, [uid])

  return (
    // Full-screen layout: header + scrollable canvas
    <div className="flex flex-col h-screen bg-white overflow-hidden">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header
        className="
          shrink-0
          flex items-center
          h-16
          px-4
          border-b border-border
          bg-white
        "
        role="banner"
      >
        {/* Left: brand title */}
        <div className="flex-1">
          <h1 className="text-sm font-semibold text-foreground leading-5">
            Workflow Builder
          </h1>
        </div>

        {/* Right: primary action */}
        <button
          onClick={handleAddNode}
          disabled={allQuestionsUsed}
          className={`
            inline-flex items-center gap-2
            h-9 px-4
            text-white text-sm font-medium
            rounded-md
            shadow-btn
            transition-colors duration-150
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-accent
            focus-visible:ring-offset-2
            ${allQuestionsUsed
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-accent hover:bg-accent-dark active:bg-accent-dark'
            }
          `}
          aria-label="Add a new question node to the workflow"
        >
          <Plus size={16} aria-hidden="true" strokeWidth={2.5} />
          Add Node
        </button>
      </header>

      {/* ── Canvas ──────────────────────────────────────────────────────── */}
      {/*
        The canvas scrolls vertically so tall workflows are fully reachable.
        overflow-x-hidden prevents horizontal bleed during the entrance animation.
      */}
      <main
        id="workflow-canvas"
        className="
          flex-1
          overflow-y-auto
          overflow-x-hidden
          canvas-grid
        "
        aria-label="Workflow canvas"
        // Tell screen readers what the live region delivers (new nodes)
        aria-live="polite"
        aria-atomic="false"
      >
        {/*
          The node sequence is centered horizontally.
          py-20 gives generous vertical breathing room so the first node
          isn't jammed at the top, matching the Figma composition.
        */}
        <div
          className="
            flex flex-col items-center
            py-20 px-6
            min-h-full
          "
          role="list"
          aria-label="Workflow nodes"
        >
          <AnimatePresence initial={false}>
            {nodes.map((node, index) => (
              <div
                key={node.id}
                role="listitem"
                className="flex flex-col items-center"
              >
                {/* Connection line above every node except the very first */}
                {index > 0 && <ConnectionLine />}

                <WorkflowNode
                  ref={(el) => {
                    if (el) {
                      nodeRefs.current.set(node.id, el)
                    } else {
                      nodeRefs.current.delete(node.id)
                    }
                  }}
                  node={node}
                  isFirst={index === 0}
                />
              </div>
            ))}
          </AnimatePresence>

        </div>
      </main>
    </div>
  )
}

