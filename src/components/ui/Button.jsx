import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Button = forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  isLoading = false,
  asChild = false,
  ...props 
}, ref) => {
  const variants = {
    primary: 'bg-foreground text-background hover:bg-foreground/90 active:scale-[0.97]',
    secondary: 'bg-white border border-border/80 text-foreground hover:border-foreground/20 hover:bg-muted/5',
    ghost: 'text-muted hover:text-foreground hover:bg-muted/5',
    accent: 'bg-accent text-white hover:bg-accent/90',
  }
  
  const sizes = {
    sm: 'h-9 px-3.5 text-[11px]',
    md: 'h-11 px-5 text-[13px]',
    lg: 'h-14 px-8 text-[13px]',
    icon: 'h-10 w-10',
  }

  return (
    <button
      ref={ref}
      className={cn(
        'relative inline-flex items-center justify-center rounded-full font-semibold',
        'transition-all duration-200 ease-out',
        'disabled:opacity-50 disabled:pointer-events-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground/20',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading}
      {...props}
    >
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </span>
      )}
      <span className={cn(isLoading && 'opacity-0')}>{children}</span>
    </button>
  )
})

Button.displayName = 'Button'
export { Button }