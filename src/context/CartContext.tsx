import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { PRODUCT } from '../data/product'

export type CartItem = {
  id: string
  name: string
  volume: string
  priceDKK: number
  image: string
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  isOpen: boolean
  addItem: (quantity?: number) => void
  setQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clear: () => void
  openCart: () => void
  closeCart: () => void
}

const STORAGE_KEY = 'ionio-cart'

const CartContext = createContext<CartContextValue | null>(null)

function readStoredItems(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (it): it is CartItem =>
        it && typeof it.id === 'string' && typeof it.quantity === 'number' && it.quantity > 0
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readStoredItems)
  const [isOpen, setIsOpen] = useState(false)

  // Persist on every change so the basket survives reloads.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable (private mode / quota) — basket simply won't persist */
    }
  }, [items])

  const addItem = useCallback((quantity = 1) => {
    const qty = Math.max(1, Math.round(quantity))
    setItems((prev) => {
      const existing = prev.find((it) => it.id === PRODUCT.id)
      if (existing) {
        return prev.map((it) =>
          it.id === PRODUCT.id ? { ...it, quantity: it.quantity + qty } : it
        )
      }
      return [
        ...prev,
        {
          id: PRODUCT.id,
          name: PRODUCT.name,
          volume: PRODUCT.volume,
          priceDKK: PRODUCT.priceDKK,
          image: PRODUCT.image,
          quantity: qty,
        },
      ]
    })
  }, [])

  const setQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((it) => it.id !== id)
        : prev.map((it) => (it.id === id ? { ...it, quantity: Math.round(quantity) } : it))
    )
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }, [])

  const clear = useCallback(() => setItems([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const count = useMemo(() => items.reduce((sum, it) => sum + it.quantity, 0), [items])
  const subtotal = useMemo(
    () => items.reduce((sum, it) => sum + it.priceDKK * it.quantity, 0),
    [items]
  )

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count,
      subtotal,
      isOpen,
      addItem,
      setQuantity,
      removeItem,
      clear,
      openCart,
      closeCart,
    }),
    [items, count, subtotal, isOpen, addItem, setQuantity, removeItem, clear, openCart, closeCart]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components -- co-locating the hook with its provider
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
