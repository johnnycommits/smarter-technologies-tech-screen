export interface WorkflowNodeData {
  /** Stable unique identifier — used as React key and for ARIA */
  id: string
  /** The question text displayed in the card body */
  question: string
  /** 1-based display index (used in the "Question #N" header) */
  order: number
}
