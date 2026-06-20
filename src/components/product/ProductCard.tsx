import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { gsap } from 'gsap'
import { useCart } from '../../context/CartContext'
import wordmarkRed from '../../assets/361890e948904ce3b548cb6a1f7efefa49925325.svg'

const DESCRIPTION_TEXT =
  'Organic extra virgin olive oil that has a deep green color with yellow reflections. It has an intense aroma with scents of fresh herb, almond and an aftertaste of tomato. It immediately presents a strong flavor discretely softened by the correct percentage of Dolce di Rossano.'

const DELIVERY_TEXT =
  'Choose between convenient pick-up or have your order delivered right to your doorstep!'

export default function ProductCard() {
  const cardRef = useRef<HTMLDivElement>(null)
  const { addItem, openCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [descriptionOpen, setDescriptionOpen] = useState(false)
  const [deliveryOpen, setDeliveryOpen] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const revealItems = card.querySelectorAll('[data-card-reveal]')

      const tl = gsap.timeline({ delay: 0.25 })
      tl.fromTo(
        card,
        {
          opacity: 0,
          y: 34,
          scale: 0.94,
          filter: 'blur(6px)',
          transformOrigin: 'bottom right',
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          scale: 1,
          duration: 1.05,
          ease: 'expo.out',
        }
      ).fromTo(
        revealItems,
        {
          opacity: 0,
          y: 16,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
        },
        '-=0.62'
      )
    }, card)

    return () => ctx.revert()
  }, [])

  const handleAddToCart = () => {
    addItem(quantity)
    openCart()
  }

  return (
    <div
      ref={cardRef}
      className="flex w-full max-w-[399px] flex-col gap-10 rounded-xl border-[3px] border-primary-red bg-primary-bg px-6 pb-7 pt-6 shadow-[0_4px_4px_rgba(0,0,0,0.10)] will-change-transform md:gap-12 md:pb-8"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3" data-card-reveal>
          <div className="w-[91px] -rotate-[3.57deg]">
            <p className="font-beth-ellen text-[19px] leading-[30px] text-primary-red">
              Olive Oil
            </p>
          </div>
          <div className="flex items-center justify-between">
            <img src={wordmarkRed} alt="Ionio" className="h-auto w-[190px] max-w-[58%] object-contain" />
            <div className="text-right">
              <p className="font-albert text-[18.7px] font-bold leading-[31px] text-primary-red">
                135 DKK
              </p>
              <p className="font-albert text-xs font-medium italic text-primary-black">
                500 ml
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10 md:gap-12">
          <p className="font-albert text-base font-light leading-[22px] text-primary-black" data-card-reveal>
            Superior quality extra virgin olive oil obtained directly from
            carefully selected olives and exclusively through mechanical
            extraction processes. Cold extracted to preserve its authentic flavor
            and natural properties. 100% Italian product
          </p>

          <div className="flex flex-col gap-[6px]" data-card-reveal>
            <div className="flex items-center justify-between rounded-[3px] border border-primary-red px-[19px] py-[9px]">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex size-6 cursor-pointer items-center justify-center border-none bg-transparent text-2xl leading-none text-primary-black"
                aria-label="Decrease quantity"
              >
                &minus;
              </button>
              <span className="font-albert text-base text-primary-black">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex size-6 cursor-pointer items-center justify-center border-none bg-transparent text-2xl leading-none text-primary-black"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="w-full cursor-pointer rounded-[3px] border-none bg-primary-red px-[19px] py-[9px] font-albert text-base text-primary-bg transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-[0.98]"
            >
              Add to cart
            </button>
          </div>

          <div className="flex flex-col gap-[9px]" data-card-reveal>
            <div className="h-px w-full bg-primary-red/30" />
            <Accordion label="DESCRIPTION" open={descriptionOpen} onToggle={() => setDescriptionOpen((v) => !v)}>
              {DESCRIPTION_TEXT}
            </Accordion>
            <div className="h-px w-full bg-primary-red/30" />
            <Accordion label="DELIVERY" open={deliveryOpen} onToggle={() => setDeliveryOpen((v) => !v)}>
              {DELIVERY_TEXT}
            </Accordion>
            <div className="h-px w-full bg-primary-red/30" />
          </div>
        </div>
      </div>
    </div>
  )
}

type AccordionProps = {
  label: string
  open: boolean
  onToggle: () => void
  children: ReactNode
}

/**
 * Dynamic dropdown — height animates via the grid-template-rows 0fr↔1fr trick
 * (no JS height measurement), with the content fading/sliding in and the chevron
 * rotating. Easing mirrors the CRM Ecosystem expandable cards (`--ease-snappy`,
 * cubic-bezier(0.23,1,0.32,1)).
 */
function Accordion({ label, open, onToggle, children }: AccordionProps) {
  return (
    <div>
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between border-none bg-transparent py-1"
      >
        <span className="font-albert text-[12.5px] font-semibold leading-4 text-primary-red">
          {label}
        </span>
        <svg
          width="14"
          height="8"
          viewBox="0 0 14 8"
          fill="none"
          aria-hidden="true"
          className={`text-primary-red transition-transform duration-300 ease-[var(--ease-snappy)] ${open ? 'rotate-180' : ''}`}
        >
          <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-[var(--ease-snappy)]"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p
            className={`pt-2 font-albert text-[12.5px] font-light leading-4 text-primary-black transition-all duration-300 ease-[var(--ease-snappy)] ${open ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'}`}
          >
            {children}
          </p>
        </div>
      </div>
    </div>
  )
}
