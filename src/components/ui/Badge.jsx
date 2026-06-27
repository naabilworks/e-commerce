import { cn } from '@/lib/utils'

export function Badge({ children, className, variant = 'default' }) {
  const variants = {
    default: 'bg-foreground text-background',
    secondary: 'bg-muted/10 text-muted border border-border',
    outline: 'border border-border text-foreground',
    accent: 'bg-accent text-white',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}