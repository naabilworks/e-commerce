import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/stores/cartStore'
import { ImageWithFallback } from '@/components/ui/ImageWithFallback'

export function ProductCard({ product, index = 0 }) {
  const [isHovered, setIsHovered] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.08,
        ease: [0.4, 0, 0.2, 1] 
      }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-muted/10">
        
        {!isImageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-muted/15" />
        )}
        
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          onLoad={() => setIsImageLoaded(true)}
          className={cn(
            'h-full w-full object-cover transition-all duration-700 ease-out',
            isHovered ? 'scale-[1.04]' : 'scale-100',
            !isImageLoaded && 'opacity-0'
          )}
        />

        <div className={cn(
          'absolute inset-0 bg-black/0 transition-all duration-300',
          isHovered && 'bg-black/[0.03]'
        )} />

        {product.isNew && (
          <span className="absolute top-3 left-3 rounded-full bg-foreground px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-background">
            New
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault()
            setIsWishlisted(!isWishlisted)
          }}
          className={cn(
            'absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200',
            isWishlisted 
              ? 'bg-red-500 text-white shadow-md' 
              : 'bg-white/90 text-foreground opacity-0 group-hover:opacity-100 hover:bg-white'
          )}
        >
          <Heart 
            className={cn('h-3.5 w-3.5 transition-transform', isWishlisted && 'fill-current scale-110')} 
            strokeWidth={2} 
          />
        </button>

        {/* Action Bar — SUDAH RAPI */}
        <div className={cn(
          'absolute bottom-3 left-3 right-3 flex gap-2 transition-all duration-300 ease-out',
          isHovered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        )}>
          <Button
            size="sm"
            className="flex-1 h-10 text-[12px] font-semibold shadow-lg bg-white text-foreground hover:bg-white/95 border-0"
            onClick={(e) => {
              e.preventDefault()
              addItem(product, product.variants?.[0])
            }}
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={2} />
              Add to Cart
            </span>
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="bg-white/90 shadow-lg border-0 h-10 w-10"
            asChild
          >
            <Link to={`/product/${product.id}`}>
              <Eye className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <p className="text-[11px] text-muted/70 uppercase tracking-[0.15em] font-medium">{product.category}</p>
        <Link 
          to={`/product/${product.id}`}
          className="block text-[15px] font-medium text-foreground transition-colors hover:text-muted/80 leading-snug"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-2.5 pt-0.5">
          <span className="text-[15px] font-semibold tracking-tight">${product.price}</span>
          {product.originalPrice && (
            <span className="text-[13px] text-muted/50 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}