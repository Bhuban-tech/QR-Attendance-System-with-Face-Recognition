import { initials } from '@/lib/formatters'
import { cn } from '@/lib/utils'

export function Avatar({
  name,
  size = 'md',
}: {
  name: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-16 w-16 text-lg',
  }
  return (
    <span
      className={cn(
        'gradient-primary flex shrink-0 items-center justify-center rounded-full font-semibold text-white',
        sizes[size],
      )}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  )
}
