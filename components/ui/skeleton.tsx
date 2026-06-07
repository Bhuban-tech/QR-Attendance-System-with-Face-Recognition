import { cn } from '@/lib/utils'

/** Shimmer skeleton placeholder. */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton rounded-lg', className)} />
}
