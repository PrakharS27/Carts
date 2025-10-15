import create from 'zustand'
import { persist } from 'zustand/middleware'

const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      add: (product) => {
        const items = get().items.slice()
        const idx = items.findIndex((i) => i.id === product.id)
        if (idx > -1) {
          items[idx].quantity += 1
        } else {
          items.push({ ...product, quantity: 1 })
        }
        set({ items })
      },
      remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
      updateQty: (id, qty) => {
        if (qty <= 0) return get().remove(id)
        set({ items: get().items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)) })
      },
      clear: () => set({ items: [] }),
    }),
    { name: 'cart-storage' }
  )
)

export default useCart
