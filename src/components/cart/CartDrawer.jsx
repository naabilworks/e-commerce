import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react'
import { useCartStore } from '@/stores/cartStore'
import { Button } from '@/components/ui/Button'
import { Link } from 'react-router-dom'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice } = useCartStore()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-card shadow-2xl shadow-black/10"
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border/60 px-6 h-[72px]">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-[18px] w-[18px] text-foreground" strokeWidth={1.5} />
                  <h2 className="text-base font-semibold tracking-tight">Your Cart</h2>
                  <span className="rounded-full bg-muted/10 px-2 py-0.5 text-[11px] font-medium text-muted">
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <button
                  onClick={closeCart}
                  className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted/10 transition-colors"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-5">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center gap-4 text-muted/60">
                    <ShoppingBag className="h-12 w-12 stroke-1 opacity-30" />
                    <p className="text-sm">Your cart is empty</p>
                    <Button variant="secondary" onClick={closeCart} size="sm">
                      <span className="inline-flex items-center gap-2">
                        Continue Shopping
                      </span>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <AnimatePresence mode="popLayout">
                      {items.map((item) => (
                        <motion.div
                          layout
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -80, height: 0, marginBottom: 0 }}
                          transition={{ duration: 0.3 }}
                          key={`${item.id}-${item.variant?.id}`}
                          className="flex gap-4"
                        >
                          <Link 
                            to={`/product/${item.id}`} 
                            onClick={closeCart}
                            className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-muted/10"
                          >
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="h-full w-full object-cover" 
                            />
                          </Link>
                          
                          <div className="flex flex-1 flex-col justify-between py-0.5">
                            <div>
                              <Link 
                                to={`/product/${item.id}`}
                                onClick={closeCart}
                                className="text-[13px] font-medium text-foreground hover:text-muted transition-colors"
                              >
                                {item.name}
                              </Link>
                              {item.variant && (
                                <p className="text-[11px] text-muted/60 mt-0.5">{item.variant.name}</p>
                              )}
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 rounded-full border border-border/80 px-2 py-1">
                                <button
                                  onClick={() => updateQuantity(item.id, item.variant?.id, item.quantity - 1)}
                                  className="flex h-6 w-6 items-center justify-center text-muted/60 hover:text-foreground transition-colors"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-4 text-center text-[13px] font-medium">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.variant?.id, item.quantity + 1)}
                                  className="flex h-6 w-6 items-center justify-center text-muted/60 hover:text-foreground transition-colors"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              
                              <span className="text-[13px] font-semibold">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={() => removeItem(item.id, item.variant?.id)}
                            className="self-start mt-1 text-muted/40 hover:text-danger transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-border/60 px-6 py-6 space-y-4 bg-card">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-muted/70">Subtotal</span>
                    <span className="text-lg font-semibold tracking-tight">${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <p className="text-[11px] text-muted/50 leading-relaxed">
                    Shipping and taxes calculated at checkout.
                  </p>
                  <Button className="w-full h-14 text-[13px] tracking-wide" size="lg">
                    <span className="inline-flex items-center gap-2.5">
                      Checkout
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </Button>
                  <button
                    onClick={closeCart}
                    className="block w-full text-center text-[13px] text-muted/60 hover:text-foreground transition-colors py-2"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}