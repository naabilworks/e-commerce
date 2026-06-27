import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, variant) => {
        const items = get().items
        const existing = items.find(
          (i) => i.id === product.id && i.variant?.id === variant?.id
        )

        if (existing) {
          set({
            items: items.map((i) =>
              i.id === product.id && i.variant?.id === variant?.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          })
        } else {
          set({ items: [...items, { ...product, variant, quantity: 1 }] })
        }
        set({ isOpen: true })
      },

      removeItem: (productId, variantId) => {
        set({
          items: get().items.filter(
            (i) => !(i.id === productId && i.variant?.id === variantId)
          ),
        })
      },

      updateQuantity: (productId, variantId, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId, variantId)
          return
        }
        set({
          items: get().items.map((i) =>
            i.id === productId && i.variant?.id === variantId
              ? { ...i, quantity }
              : i
          ),
        })
      },

      getTotalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),
      getTotalPrice: () => get().items.reduce((acc, i) => acc + i.price * i.quantity, 0),

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      closeCart: () => set({ isOpen: false }),
    }),
    { name: 'cart-storage' }
  )
)