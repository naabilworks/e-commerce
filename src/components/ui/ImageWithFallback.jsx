import { useState } from 'react'
import { cn } from '@/lib/utils'

export function ImageWithFallback({ src, alt, className, onLoad, ...props }) {
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  if (hasError) {
    return (
      <div className={cn('flex items-center justify-center bg-muted/10', className)} {...props}>
        <div className="text-center p-4">
          <div className="mx-auto h-8 w-8 rounded-full border-2 border-dashed border-muted/30 mb-2" />
          <span className="text-xs text-muted">{alt}</span>
        </div>
      </div>
    )
  }

  return (
    <>
      {!isLoaded && (
        <div className={cn('absolute inset-0 animate-pulse bg-muted/20', className)} />
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => {
          setIsLoaded(true)
          onLoad?.()
        }}
        onError={() => setHasError(true)}
        className={cn(
          'transition-opacity duration-300',
          !isLoaded && 'opacity-0',
          isLoaded && 'opacity-100',
          className
        )}
        {...props}
      />
    </>
  )
}