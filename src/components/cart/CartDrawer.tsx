import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useCart, type CartItem } from '../../context/CartContext'
import { formatDKK } from '../../data/product'
import { redirectToCheckout } from '../../lib/stripe'
import oliveSprig from '../../assets/olive-shape-1.svg'

/* Small stroke icons matching the site's existing +/- and chevron style. */
function MinusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8H13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function LineItem({
  item,
  index,
  open,
  onSetQuantity,
  onRemove,
}: {
  item: CartItem
  index: number
  open: boolean
  onSetQuantity: (id: string, quantity: number) => void
  onRemove: (id: string) => void
}) {
  return (
    <li
      className="flex gap-4 py-5 motion-safe:[animation:cart-item-in_0.5s_var(--ease-snappy)_both]"
      style={open ? { animationDelay: `${0.12 + index * 0.06}s` } : undefined}
    >
      <div className="flex h-[88px] w-[68px] flex-shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-warm-tan/60">
        <img src={item.image} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-batang text-[19px] leading-[1.15] text-primary-black">{item.name}</p>
            <p className="mt-0.5 font-albert text-[12px] font-medium italic text-primary-black/70">
              {item.volume} · {formatDKK(item.priceDKK)}
            </p>
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="-mr-1 -mt-1 flex size-7 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-primary-black/45 transition-colors duration-150 hover:text-primary-red"
            aria-label={`Remove ${item.name} from basket`}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-3 rounded-[3px] border border-primary-red/50 px-3 py-1.5">
            <button
              onClick={() => onSetQuantity(item.id, item.quantity - 1)}
              className="flex size-5 cursor-pointer items-center justify-center border-none bg-transparent text-primary-black transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-90"
              aria-label="Decrease quantity"
            >
              <MinusIcon />
            </button>
            <span className="min-w-5 text-center font-albert text-[15px] text-primary-black">
              {item.quantity}
            </span>
            <button
              onClick={() => onSetQuantity(item.id, item.quantity + 1)}
              className="flex size-5 cursor-pointer items-center justify-center border-none bg-transparent text-primary-black transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-90"
              aria-label="Increase quantity"
            >
              <PlusIcon />
            </button>
          </div>
          <p className="font-albert text-[15px] font-semibold text-primary-red">
            {formatDKK(item.priceDKK * item.quantity)}
          </p>
        </div>
      </div>
    </li>
  )
}

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
      <img src={oliveSprig} alt="" className="h-14 w-14 opacity-80" />
      <div>
        <p className="font-batang text-[26px] leading-tight text-primary-black">
          Your basket is empty
        </p>
        <p className="mx-auto mt-3 max-w-[34ch] font-albert text-[14px] font-light leading-[22px] text-primary-black/70">
          Add a bottle of our Calabrian extra virgin olive oil to start your order.
        </p>
      </div>
      <Link
        to="/product"
        onClick={onClose}
        className="rounded-[3px] bg-primary-red px-7 py-2.5 font-albert text-[15px] text-primary-bg no-underline transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-[0.98]"
      >
        Browse the oil
      </Link>
    </div>
  )
}

export default function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, setQuantity, removeItem } = useCart()

  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)

  // Swipe-to-dismiss (mobile/touch): axis-locked rightward drag.
  const [dragX, setDragX] = useState(0)
  const draggingRef = useRef(false)
  const axisRef = useRef<null | 'x' | 'y'>(null)
  const startRef = useRef({ x: 0, y: 0 })

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'touch') return
    startRef.current = { x: e.clientX, y: e.clientY }
    axisRef.current = null
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'touch') return
    const dx = e.clientX - startRef.current.x
    const dy = e.clientY - startRef.current.y
    if (axisRef.current === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      axisRef.current = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
      if (axisRef.current === 'x') {
        draggingRef.current = true
        panelRef.current?.setPointerCapture(e.pointerId)
      }
    }
    if (axisRef.current === 'x') setDragX(Math.max(0, dx))
  }
  const endDrag = () => {
    if (!draggingRef.current) {
      axisRef.current = null
      return
    }
    draggingRef.current = false
    axisRef.current = null
    const width = panelRef.current?.offsetWidth ?? window.innerWidth
    const shouldClose = dragX > width * 0.33
    setDragX(0)
    if (shouldClose) closeCart()
  }

  const handleCheckout = useCallback(() => {
    redirectToCheckout(count)
  }, [count])

  // Lock body scroll, manage focus, Esc + focus trap — only while open.
  useEffect(() => {
    if (!isOpen) return

    lastFocusedRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => panelRef.current?.focus(), 50)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCart()
        return
      }
      if (e.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
      lastFocusedRef.current?.focus?.()
    }
  }, [isOpen, closeCart])

  const dragging = dragX > 0

  return createPortal(
    <div
      className="fixed inset-0 z-[100]"
      aria-hidden={!isOpen}
      style={isOpen ? undefined : { pointerEvents: 'none' }}
    >
      {/* Backdrop scrim */}
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-primary-black/45 backdrop-blur-[2px] transition-opacity duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping basket"
        tabIndex={-1}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{
          touchAction: 'pan-y',
          ...(dragging ? { transform: `translateX(${dragX}px)`, transition: 'none' } : {}),
        }}
        className={`absolute right-0 top-0 z-[110] flex h-dvh w-full flex-col bg-primary-bg shadow-[-8px_0_40px_rgba(0,0,0,0.12)] outline-none transition-transform duration-[450ms] ease-[var(--ease-drawer)] will-change-transform motion-reduce:transition-none md:w-[clamp(380px,33vw,460px)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 pb-4 pt-[max(1.5rem,env(safe-area-inset-top))]">
          <div>
            <p className="-rotate-[3deg] font-beth-ellen text-[18px] leading-none text-primary-red">
              Your
            </p>
            <h2 className="mt-1 font-batang text-[28px] leading-none text-primary-black">
              Basket{' '}
              <span className="font-albert text-[16px] font-light text-primary-black/55">
                ({count})
              </span>
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            onClick={closeCart}
            className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-primary-black outline-none transition-colors duration-150 hover:text-primary-red focus-visible:ring-2 focus-visible:ring-primary-red/50"
            aria-label="Close basket"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="mx-6 h-px bg-primary-red/30" />

        {items.length === 0 ? (
          <EmptyState onClose={closeCart} />
        ) : (
          <>
            <ul className="flex-1 divide-y divide-primary-red/20 overflow-y-auto overscroll-contain px-6">
              {items.map((item, index) => (
                <LineItem
                  key={item.id}
                  item={item}
                  index={index}
                  open={isOpen}
                  onSetQuantity={setQuantity}
                  onRemove={removeItem}
                />
              ))}
            </ul>

            {/* Footer */}
            <div className="border-t border-primary-red/20 bg-primary-bg px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <div className="flex items-baseline justify-between">
                <span className="font-albert text-[15px] text-primary-black/80">Subtotal</span>
                <span className="font-batang text-[24px] leading-none text-primary-black">
                  {formatDKK(subtotal)}
                </span>
              </div>
              <p className="mt-1.5 font-albert text-[12px] font-light text-primary-black/55">
                Shipping &amp; taxes calculated at checkout.
              </p>

              <button
                onClick={handleCheckout}
                className="mt-4 w-full cursor-pointer rounded-[3px] border-none bg-primary-red px-5 py-3 font-albert text-[16px] text-primary-bg transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-[0.99]"
              >
                Checkout
              </button>
              <p className="mt-2.5 text-center font-albert text-[11px] font-light tracking-wide text-primary-black/50">
                Secure checkout via Stripe
              </p>

              <button
                onClick={closeCart}
                className="mt-1 w-full cursor-pointer border-none bg-transparent py-1 font-albert text-[13px] text-primary-black/65 underline-offset-4 transition-colors duration-150 hover:text-primary-red hover:underline"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>,
    document.body
  )
}
