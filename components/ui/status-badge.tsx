import { cn } from '@/lib/utils'
import type { Status } from '@/lib/mock-data'

export function StatusBadge({ status }: { status: Status }) {
  const map: Record<Status, { label: string; cls: string }> = {
    present: { label: 'Present', cls: 'bg-success/15 text-success border-success/30' },
    late: { label: 'Late', cls: 'bg-warning/15 text-warning border-warning/30' },
    absent: { label: 'Absent', cls: 'bg-error/15 text-error border-error/30' },
  }
  const { label, cls } = map[status]
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        cls,
      )}
    >
      {label}
    </span>
  )
}
