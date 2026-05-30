import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from '../layout/Header'
import Footer from '../layout/Footer'
import ProductCard from './ProductCard'
import { useCart } from '../../context/CartContext'

import bottle from '../../assets/7bc94a4fc8a01a0f67d6d526dddbda2b17cb7ed3.png'
import bread from '../../assets/11c84b80743ac29ad9703542f7e7cdb288b53867.png'
import olivesHands from '../../assets/3390d30c85d6d4ae4cd82c010bcc153740c77f6c.png'
import wordmark from '../../assets/361890e948904ce3b548cb6a1f7efefa49925325.svg'
import olive1 from '../../assets/olive-shape-1.svg'
import olive2 from '../../assets/olive-shape-2.svg'
import olive3 from '../../assets/olive-shape-3.svg'
import arrowChevron from '../../assets/arrow-chevron.svg'

gsap.registerPlugin(ScrollTrigger)

const DESCRIPTION =
  'Superior quality extra virgin olive oil obtained directly from carefully selected olives and exclusively through mechanical extraction processes. Cold extracted to preserve its authentic flavor and natural properties. 100% Italian product'

const ALLERGENS_TEXT =
  "L'olio d'oliva calabrese è un tesoro della tradizione, prodotto con olive raccolte a mano nei soleggiati uliveti della regione."

const DELIVERY_TEXT = 'Delivery information will be provided at checkout.'

const BLOCK_ONE = 'Our first product tells you everything you need to know about who we are.'

const BLOCK_TWO =
  'A certified organic extra virgin olive oil, produced in Pietrapaola — a historic estate nestled in the hills of Calabria, overlooking the Ionian Sea — where olive cultivation has continued since the seventeenth century.'

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/** Floaty double chevron built from the Figma weui:arrow-filled svg. */
function ArrowPair({ dir }: { dir: 'up' | 'down' }) {
  return (
    <div className={`flex flex-col items-center ${dir === 'up' ? 'rotate-180' : ''}`}>
      <div data-arrow-float className="flex flex-col items-center will-change-transform">
        <img src={arrowChevron} alt="" className="h-7 w-3.5 rotate-90" />
        <img src={arrowChevron} alt="" className="-mt-1.5 h-3.5 w-[7px] rotate-90" />
      </div>
    </div>
  )
}

export default function MobileProductExperience() {
  const reduced = useReducedMotion()
  return reduced ? <StaticExperience /> : <AnimatedExperience />
}

/* -------------------------------------------------------------------------- */
/*  Animated experience — one pinned surface, snap-driven discrete steps       */
/*  Step 0 collapsed · 1 expanded · 2 block 1 · 3 block 2                       */
/*  Visuals animate on snap settle (NOT scrubbed) → no half-blurred in-between  */
/* -------------------------------------------------------------------------- */

function AnimatedExperience() {
  const pinRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const cardHeaderRef = useRef<HTMLDivElement>(null)
  const bottleRef = useRef<HTMLDivElement>(null)
  const dimRef = useRef<HTMLDivElement>(null)
  const upChevronRef = useRef<HTMLDivElement>(null)
  const downChevronRef = useRef<HTMLDivElement>(null)

  const { addItem, openCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [allergensOpen, setAllergensOpen] = useState(false)
  const [deliveryOpen, setDeliveryOpen] = useState(false)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      const pin = pinRef.current
      const card = cardRef.current
      const header = cardHeaderRef.current
      if (!pin || !card || !header) return

      const cardHeight = card.offsetHeight
      const peek = header.offsetTop + header.offsetHeight + 10
      const collapsedY = cardHeight - peek

      const bottle = bottleRef.current
      const dim = dimRef.current
      const upChev = upChevronRef.current
      const downChev = downChevronRef.current
      const body = card.querySelectorAll('[data-card-body]')
      const block1 = pin.querySelector('[data-block="1"]')
      const block2 = pin.querySelector('[data-block="2"]')
      const floatCards = pin.querySelectorAll<HTMLElement>('[data-floatcard]')
      const olives = pin.querySelectorAll<HTMLElement>('[data-olive]')
      const textArrows = pin.querySelectorAll<HTMLElement>('[data-text-arrow]')

      /* initial visual = step 0 (collapsed) */
      gsap.set(card, { y: collapsedY, opacity: 1 })
      gsap.set(bottle, { filter: 'blur(0px)', scale: 1.06, opacity: 1 })
      gsap.set(dim, { opacity: 0 })
      gsap.set(upChev, { opacity: 1 })
      gsap.set(downChev, { opacity: 0 })
      gsap.set(body, { opacity: 0, y: 18 })
      gsap.set(block1, { opacity: 0, y: 30 })
      gsap.set(block2, { opacity: 0, y: 42 })
      gsap.set(floatCards, { opacity: 0, scale: 0.92 })
      gsap.set(olives, { opacity: 0 })
      gsap.set(textArrows, { opacity: 0 })

      const D = 0.5
      const current = { step: 0 }

      /* Animate the whole stage to a discrete step. Idempotent + interruptible
         (overwrite:'auto'), so fast scrolls retarget smoothly. */
      const applyStep = (idx: number) => {
        gsap.to(card, {
          y: idx === 0 ? collapsedY : 0,
          opacity: idx <= 1 ? 1 : 0,
          duration: D,
          ease: 'power3.out',
          overwrite: 'auto',
        })
        gsap.to(bottle, {
          opacity: idx <= 1 ? 1 : 0,
          filter: `blur(${idx === 0 ? 0 : 7}px)`,
          duration: D,
          ease: 'power2.out',
          overwrite: 'auto',
        })
        gsap.to(dim, { opacity: idx === 1 ? 0.28 : 0, duration: D, ease: 'power2.out', overwrite: 'auto' })
        gsap.to(body, {
          opacity: idx >= 1 ? 1 : 0,
          y: idx >= 1 ? 0 : 18,
          duration: D * 0.8,
          stagger: idx >= 1 ? 0.04 : 0,
          ease: 'power3.out',
          overwrite: 'auto',
        })
        gsap.to(upChev, { opacity: idx === 0 ? 1 : 0, duration: 0.3, overwrite: 'auto' })
        gsap.to(downChev, { opacity: idx === 1 ? 1 : 0, duration: 0.3, overwrite: 'auto' })
        gsap.to(block1, {
          opacity: idx === 2 ? 1 : 0,
          y: idx === 2 ? 0 : idx < 2 ? 30 : -34,
          duration: D,
          ease: 'power3.out',
          overwrite: 'auto',
        })
        gsap.to(block2, { opacity: idx === 3 ? 1 : 0, y: idx === 3 ? 0 : 42, duration: D, ease: 'power3.out', overwrite: 'auto' })
        gsap.to(olives, { opacity: idx >= 2 ? 1 : 0, duration: D, overwrite: 'auto' })
        gsap.to(floatCards, { opacity: idx === 2 ? 1 : 0, scale: idx === 2 ? 1 : 0.92, duration: D, ease: 'power3.out', overwrite: 'auto' })
        gsap.to(textArrows, { opacity: idx >= 2 ? 1 : 0, duration: 0.3, overwrite: 'auto' })
      }

      ScrollTrigger.create({
        trigger: pin,
        start: 'top top',
        end: '+=400%',
        pin: true,
        anticipatePin: 1,
        snap: {
          snapTo: [0, 1 / 3, 2 / 3, 1],
          duration: { min: 0.18, max: 0.4 },
          ease: 'power2.inOut',
          directional: true,
        },
        onUpdate: (self) => {
          const idx = Math.round(self.progress * 3)
          if (idx !== current.step) {
            current.step = idx
            applyStep(idx)
          }
        },
      })

      /* time-based autonomous drift (the floaty feel — independent of scroll) */
      olives.forEach((el, i) => {
        const inner = el.querySelector('[data-olive-inner]')
        if (inner) {
          gsap.to(inner, {
            x: 9 + i * 4,
            y: 13 + i * 5,
            rotation: i % 2 ? 9 : -9,
            duration: 7 + i * 1.7,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          })
        }
      })
      floatCards.forEach((el, i) => {
        const inner = el.querySelector('[data-floatcard-inner]')
        if (inner) {
          gsap.to(inner, {
            y: i % 2 ? -10 : 10,
            rotation: i % 2 ? -2.2 : 2.2,
            duration: 5 + i,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          })
        }
      })
      pin.querySelectorAll<HTMLElement>('[data-arrow-float]').forEach((el, i) => {
        gsap.to(el, { y: 6, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * 0.18 })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <div>
      <Header variant="solid" />

      {/* Unified pinned surface: card morph → text blocks (snap-driven) */}
      <section ref={pinRef} className="relative h-dvh overflow-hidden bg-primary-bg">
        {/* bottle background (fades to beige for the text phase) */}
        <div ref={bottleRef} className="absolute inset-0 will-change-transform">
          <img src={bottle} alt="Ionio olive oil bottle" className="h-full w-full object-cover" />
        </div>
        <div ref={dimRef} className="absolute inset-0 bg-black opacity-0 backdrop-blur-[1px]" />

        {/* text phase: olives, floating cards, blocks, arrows */}
        <div className="pointer-events-none absolute inset-0">
          <div data-olive className="absolute right-[-12px] top-[20%] h-[44px] w-[42px]">
            <div data-olive-inner className="h-full w-full"><img src={olive1} alt="" className="h-full w-full" /></div>
          </div>
          <div data-olive className="absolute bottom-[18%] left-[-16px] h-[35px] w-[33px]">
            <div data-olive-inner className="h-full w-full"><img src={olive2} alt="" className="h-full w-full" /></div>
          </div>
          <div data-olive className="absolute left-[-10px] top-[42%] h-[34px] w-[32px]">
            <div data-olive-inner className="h-full w-full"><img src={olive3} alt="" className="h-full w-full" /></div>
          </div>

          <div data-floatcard className="absolute right-[6%] top-[11%] h-[150px] w-[120px]">
            <div data-floatcard-inner className="h-full w-full overflow-hidden rounded-[4px]"><img src={bread} alt="" className="h-full w-full object-cover" /></div>
          </div>
          <div data-floatcard className="absolute bottom-[13%] left-[5%] h-[150px] w-[118px]">
            <div data-floatcard-inner className="h-full w-full overflow-hidden rounded-[4px]"><img src={olivesHands} alt="" className="h-full w-full object-cover" /></div>
          </div>

          <div data-text-arrow className="absolute left-1/2 top-6 -translate-x-1/2"><ArrowPair dir="up" /></div>
          <div data-text-arrow className="absolute bottom-6 left-1/2 -translate-x-1/2"><ArrowPair dir="down" /></div>

          <div className="absolute inset-0 flex items-center justify-center px-6">
            <div data-block="1" className="absolute flex w-full max-w-[328px] flex-col items-center gap-4 text-center">
              <p className="font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red">Molto fiko</p>
              <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black">{BLOCK_ONE}</p>
            </div>
            <div data-block="2" className="absolute flex w-full max-w-[328px] flex-col items-center gap-4 text-center">
              <p className="font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red">Molto fiko</p>
              <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black">{BLOCK_TWO}</p>
            </div>
          </div>
        </div>

        {/* product card — edge-to-edge bottom sheet. Spacing mirrors Figma 102:1564. */}
        <div
          ref={cardRef}
          className="absolute inset-x-0 bottom-0 flex flex-col gap-[42px] rounded-t-[24px] border-x-[0.5px] border-t-[0.5px] border-primary-red bg-primary-bg px-6 pb-4 pt-5 shadow-[0_-12px_4px_rgba(0,0,0,0.05)] will-change-transform"
        >
          {/* up-chevron is absolutely placed so it never inflates the collapsed peek */}
          <div ref={upChevronRef} className="pointer-events-none absolute left-1/2 top-1.5 -translate-x-1/2">
            <ArrowPair dir="up" />
          </div>

          {/* Product info */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <div ref={cardHeaderRef} className="flex flex-col gap-3">
                <p className="-rotate-[3.57deg] self-start font-beth-ellen text-[16px] leading-none text-primary-red">Olive Oil</p>
                <div className="flex items-center justify-between">
                  <img src={wordmark} alt="Ionio" className="h-6 w-auto object-contain" />
                  <div className="text-right">
                    <p className="font-albert text-[16px] font-bold leading-none text-primary-red">135 DKK</p>
                    <p className="font-albert text-[12px] font-medium italic text-primary-black">500 ml</p>
                  </div>
                </div>
              </div>

              <p data-card-body className="font-albert text-[16px] font-light leading-[22px] text-primary-black">
                {DESCRIPTION}
              </p>
            </div>

            <div data-card-body className="flex flex-col gap-3">
              <div className="h-px w-full bg-primary-red/30" />
              <Accordion label="ALLERGENS" open={allergensOpen} onToggle={() => setAllergensOpen((v) => !v)}>
                {ALLERGENS_TEXT}
              </Accordion>
              <div className="h-px w-full bg-primary-red/30" />
              <Accordion label="DELIVERY" open={deliveryOpen} onToggle={() => setDeliveryOpen((v) => !v)}>
                {DELIVERY_TEXT}
              </Accordion>
            </div>
          </div>

          {/* Action buttons */}
          <div data-card-body className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  addItem(quantity)
                  openCart()
                }}
                className="w-full cursor-pointer rounded-[4px] border-none bg-primary-red px-4 py-2.5 font-albert text-[18px] text-primary-bg transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-[0.98]"
              >
                Add to basket
              </button>
              <div className="flex items-center justify-center gap-6 rounded-[4px] border border-primary-black px-4 py-2.5">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex size-5 cursor-pointer items-center justify-center border-none bg-transparent text-primary-black transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-90"
                  aria-label="Decrease quantity"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8H13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
                <span className="min-w-4 text-center font-albert text-[18px] text-primary-black">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex size-5 cursor-pointer items-center justify-center border-none bg-transparent text-primary-black transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-90"
                  aria-label="Increase quantity"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
            <div ref={downChevronRef} className="flex justify-center">
              <ArrowPair dir="down" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

type AccordionProps = {
  label: string
  open: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Accordion({ label, open, onToggle, children }: AccordionProps) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between border-none bg-transparent py-1"
        aria-expanded={open}
      >
        <span className="font-albert text-[13px] font-semibold leading-4 text-primary-red">{label}</span>
        <svg
          width="14"
          height="8"
          viewBox="0 0 14 8"
          fill="none"
          className={`text-primary-red transition-transform duration-200 ease-[var(--ease-snappy)] ${open ? 'rotate-180' : ''}`}
        >
          <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-[var(--ease-snappy)]"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="pt-2 font-albert text-[13px] font-light leading-4 text-primary-black">{children}</p>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Reduced-motion static fallback                                            */
/* -------------------------------------------------------------------------- */

function StaticExperience() {
  return (
    <div>
      <Header variant="solid" />
      <section className="relative h-[58vh] min-h-[420px] overflow-hidden bg-primary-bg">
        <img src={bottle} alt="Ionio olive oil bottle" className="h-full w-full object-cover" />
      </section>
      <div className="relative -mt-20 px-4">
        <div className="mx-auto max-w-[420px]">
          <ProductCard />
        </div>
      </div>
      <div className="flex flex-col items-center gap-16 px-6 py-20 text-center">
        <div className="flex max-w-[328px] flex-col items-center gap-4">
          <p className="font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red">Molto fiko</p>
          <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black">{BLOCK_ONE}</p>
        </div>
        <div className="flex max-w-[328px] flex-col items-center gap-4">
          <p className="font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red">Molto fiko</p>
          <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black">{BLOCK_TWO}</p>
        </div>
      </div>
      <Footer />
    </div>
  )
}
