import { cn } from '@/lib/utils'

export function Dot({
  color = 'success',
  pulse = true,
  label,
}: {
  color?: 'success' | 'warning' | 'error' | 'primary'
  pulse?: boolean
  label?: string
}) {
  const colors = {
    success: 'bg-success',
    warning: 'bg-warning',
    error: 'bg-error',
    primary: 'bg-primary',
  }
  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative flex h-2.5 w-2.5">
        {pulse && (
          <span
            className={cn(
              'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75',
              colors[color],
            )}
          />
        )}
        <span className={cn('relative inline-flex h-2.5 w-2.5 rounded-full', colors[color])} />
      </span>
      {label && <span className="text-xs font-medium text-muted-foreground">{label}</span>}
    </span>
  )
}
