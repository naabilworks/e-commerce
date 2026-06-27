import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Check, ArrowLeft, Heart, Truck, Shield, RotateCcw } from 'lucide-react'
import { products } from '@/lib/data'
import { useCartStore } from '@/stores/cartStore'
import { Button } from '@/components/ui/Button'
import { ProductCard } from '@/components/product/ProductCard'
import { PageTransition } from '@/components/layout/PageTransition'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0])
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)
  
  const addItem = useCartStore((s) => s.addItem)

  useEffect(() => {
    setSelectedImage(0)
    setSelectedVariant(product?.variants?.[0])
    setQuantity(1)
    setIsAdded(false)
  }, [id, product])

  if (!product) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-background pb-16">
          <div className="pt-24 pb-6 px-6">
            <div className="mx-auto max-w-7xl">
              <Link to="/" className="inline-flex items-center gap-2 text-[13px] text-muted/70 hover:text-foreground transition-colors">
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
                Back to collection
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <h1 className="text-2xl font-semibold text-foreground">Product not found</h1>
              <p className="mt-2 text-muted/60 text-sm">The product you're looking for doesn't exist.</p>
              <Link to="/" className="mt-6 inline-block text-muted hover:text-foreground transition-colors text-sm">
                ← Back to collection
              </Link>
            </div>
          </div>
        </div>
      </PageTransition>
    )
  }

  const handleAddToCart = () => {
    setIsAdding(true)
    setTimeout(() => {
      addItem(product, selectedVariant)
      setIsAdding(false)
      setIsAdded(true)
      setTimeout(() => setIsAdded(false), 2000)
    }, 600)
  }

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 4)

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-16">
        {/* Breadcrumb */}
        <div className="pt-24 pb-6 px-6">
          <div className="mx-auto max-w-7xl">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-[13px] text-muted/70 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
              Back to collection
            </Link>
          </div>
        </div>

        {/* Main Product */}
        <div className="px-6 pb-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              
              {/* Left: Image Gallery */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-muted/10">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={selectedImage}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      src={product.images[selectedImage]}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-md shadow-sm transition-all hover:scale-105"
                  >
                    <Heart 
                      className={`h-4 w-4 transition-colors ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-foreground'}`} 
                      strokeWidth={1.5} 
                    />
                  </button>
                </div>

                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative aspect-square w-20 overflow-hidden rounded-xl transition-all duration-200 ${
                        selectedImage === i 
                          ? 'ring-2 ring-foreground ring-offset-2' 
                          : 'opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Right: Product Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex flex-col justify-center lg:py-8"
              >
                <div className="space-y-8">
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                        {product.category}
                      </span>
                      {product.isNew && (
                        <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                          New
                        </span>
                      )}
                    </div>
                    <h1 className="text-[36px] lg:text-[44px] font-semibold tracking-tight leading-tight text-foreground">
                      {product.name}
                    </h1>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[28px] font-semibold tracking-tight">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-muted/50 line-through">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <p className="text-[15px] text-muted/80 leading-[1.8]">
                    {product.description}
                  </p>

                  {product.variants && (
                    <div className="space-y-3">
                      <span className="text-[13px] font-medium text-foreground">Color — <span className="text-muted">{selectedVariant?.name}</span></span>
                      <div className="flex gap-3">
                        {product.variants.map((variant) => (
                          <button
                            key={variant.id}
                            onClick={() => setSelectedVariant(variant)}
                            className={`group relative flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-[13px] transition-all duration-200 ${
                              selectedVariant?.id === variant.id
                                ? 'border-foreground bg-foreground text-background shadow-md'
                                : 'border-border/80 text-foreground hover:border-foreground/30'
                            }`}
                          >
                            <span 
                              className="h-4 w-4 rounded-full border border-black/10 shadow-sm" 
                              style={{ backgroundColor: variant.color }} 
                            />
                            {variant.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    <span className="text-[13px] font-medium text-foreground">Quantity</span>
                    <div className="inline-flex items-center gap-1 rounded-full border border-border/80 px-2 py-1.5">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-full text-muted/60 hover:text-foreground hover:bg-muted/5 transition-colors"
                      >
                        <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                      <span className="w-10 text-center text-[15px] font-semibold">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-full text-muted/60 hover:text-foreground hover:bg-muted/5 transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  </div>

                  {/* CTA — SUDAH RAPI */}
                  <div className="flex gap-3 pt-2">
                    <Button
                      size="lg"
                      className={`flex-1 h-14 text-[13px] tracking-wide transition-all duration-300 ${
                        isAdded ? 'bg-accent hover:bg-accent' : ''
                      }`}
                      isLoading={isAdding}
                      onClick={handleAddToCart}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        {isAdded ? (
                          <>
                            <Check className="h-4 w-4" strokeWidth={2.5} />
                            Added to Cart
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-4 w-4" strokeWidth={2} />
                            Add to Cart — ${(product.price * quantity).toFixed(2)}
                          </>
                        )}
                      </span>
                    </Button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="flex flex-col items-center gap-2 rounded-xl border border-border/50 p-4 text-center">
                      <Truck className="h-5 w-5 text-muted/60" strokeWidth={1.5} />
                      <span className="text-[11px] text-muted/70 leading-tight">Free Shipping</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 rounded-xl border border-border/50 p-4 text-center">
                      <Shield className="h-5 w-5 text-muted/60" strokeWidth={1.5} />
                      <span className="text-[11px] text-muted/70 leading-tight">2 Year Warranty</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 rounded-xl border border-border/50 p-4 text-center">
                      <RotateCcw className="h-5 w-5 text-muted/60" strokeWidth={1.5} />
                      <span className="text-[11px] text-muted/70 leading-tight">30 Day Returns</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="border-t border-border/50 px-6 py-20">
            <div className="mx-auto max-w-7xl">
              <h2 className="text-[24px] font-semibold tracking-tight text-foreground mb-10">You might also like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  )
}