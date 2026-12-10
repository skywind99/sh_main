import { STATUS_META } from '../data/categories'
import type { ProgramStatus } from '../types'

export function StatusBadge({ status }: { status: ProgramStatus }) {
  const m = STATUS_META[status]
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${m.className}`}>
      <span className={`size-1.5 rounded-full ${m.dot}`} />
      {m.label}
    </span>
  )
}
