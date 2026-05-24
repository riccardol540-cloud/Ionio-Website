import { useState } from 'react'
import { redirectToCheckout } from '../../lib/stripe'

export default function ProductCard() {
  const [quantity, setQuantity] = useState(1)
  const [allergensOpen, setAllergensOpen] = useState(true)
  const [deliveryOpen, setDeliveryOpen] = useState(false)

  const handleAddToCart = () => {
    redirectToCheckout(quantity)
  }

  return (
    <div className="flex w-full max-w-[399px] flex-col gap-12 rounded-xl border-3 border-primary-red bg-primary-bg px-6 pb-8 pt-6 shadow-md">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <div className="-rotate-[3.57deg]">
            <p className="font-beth-ellen text-xl text-primary-red">
              Olive Oil
            </p>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-beth-ellen text-2xl text-primary-red">
              Ionio
            </span>
            <div className="text-right">
              <p className="font-albert text-lg font-bold text-primary-red">
                135 DKK
              </p>
              <p className="font-albert text-xs font-medium italic text-primary-black">
                500 ml
              </p>
            </div>
          </div>
        </div>

        <p className="font-albert text-base font-light leading-[22px] text-primary-black">
          Superior quality extra virgin olive oil obtained directly from
          carefully selected olives and exclusively through mechanical
          extraction processes. Cold extracted to preserve its authentic flavor
          and natural properties. 100% Italian product
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between rounded border border-primary-red px-5 py-2.5">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="flex h-6 w-6 cursor-pointer items-center justify-center border-none bg-transparent text-xl text-primary-black"
            aria-label="Decrease quantity"
          >
            &minus;
          </button>
          <span className="font-albert text-base text-primary-black">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="flex h-6 w-6 cursor-pointer items-center justify-center border-none bg-transparent text-xl text-primary-black"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          className="w-full cursor-pointer rounded bg-primary-red px-5 py-2.5 font-albert text-base text-primary-bg border-none"
        >
          Add to cart
        </button>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="h-px w-full bg-primary-red/30" />

        <div>
          <button
            onClick={() => setAllergensOpen(!allergensOpen)}
            className="flex w-full cursor-pointer items-center justify-between border-none bg-transparent py-1"
          >
            <span className="font-albert text-xs font-semibold tracking-wide text-primary-red">
              ALLERGENS
            </span>
            <svg
              width="14"
              height="8"
              viewBox="0 0 14 8"
              fill="none"
              className={`transition-transform ${allergensOpen ? 'rotate-180' : ''}`}
            >
              <path d="M1 1L7 7L13 1" stroke="#8a2528" strokeWidth="1.5" />
            </svg>
          </button>
          {allergensOpen && (
            <p className="mt-2 font-albert text-xs font-light leading-[16px] text-primary-black">
              L&apos;olio d&apos;oliva calabrese è un tesoro della tradizione,
              prodotto con olive raccolte a mano nei soleggiati uliveti della
              regione.
            </p>
          )}
        </div>

        <div className="h-px w-full bg-primary-red/30" />

        <div>
          <button
            onClick={() => setDeliveryOpen(!deliveryOpen)}
            className="flex w-full cursor-pointer items-center justify-between border-none bg-transparent py-1"
          >
            <span className="font-albert text-xs font-semibold tracking-wide text-primary-red">
              DELIVERY
            </span>
            <svg
              width="14"
              height="8"
              viewBox="0 0 14 8"
              fill="none"
              className={`transition-transform ${deliveryOpen ? 'rotate-180' : ''}`}
            >
              <path d="M1 1L7 7L13 1" stroke="#8a2528" strokeWidth="1.5" />
            </svg>
          </button>
          {deliveryOpen && (
            <p className="mt-2 font-albert text-xs font-light leading-[16px] text-primary-black">
              Delivery information will be provided at checkout.
            </p>
          )}
        </div>

        <div className="h-px w-full bg-primary-red/30" />
      </div>
    </div>
  )
}
