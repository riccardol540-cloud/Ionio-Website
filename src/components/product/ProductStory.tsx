import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

import { useSnapStory } from '../../hooks/useSnapStory'
import { FloatCard, type FloatCardData } from '../common/FloatCard'
import tasting from '../../assets/story-tasting.jpg'
import redLights from '../../assets/story-redlights.jpg'
import oilPour from '../../assets/story-oilpour.jpg'
import groveDusk from '../../assets/story-grove-dusk.jpg'
import olive1 from '../../assets/olive-shape-1.svg'
import olive2 from '../../assets/olive-shape-2.svg'
import olive3 from '../../assets/olive-shape-3.svg'

const BLOCK_ONE = {
  heading: 'Born by the Ionian Sea',
  body: 'Our first product tells you everything you need to know about who we are.',
}

const BLOCK_TWO = {
  heading: 'Rooted in tradition',
  body: 'A certified organic extra virgin olive oil from Pietrapaola, a historic estate in Calabria, has been produced since the seventeenth century, overlooking the Ionian Sea.',
}

// Scattered desktop cards — kept clear of the centred text column.
const desktopCards: FloatCardData[] = [
  { src: tasting, style: { left: '5%', top: '12%', width: '13%' } },
  { src: redLights, style: { right: '6%', top: '10%', width: '13%' } },
  { src: oilPour, style: { left: '8%', bottom: '10%', width: '12%' } },
  { src: groveDusk, style: { right: '7%', bottom: '11%', width: '13%' } },
]

// Mobile cards: smaller and tucked into the corners so the centred text stays readable.
const mobileCards: FloatCardData[] = [
  { src: tasting, style: { left: '2%', top: '7%', width: '25%' } },
  { src: redLights, style: { right: '2%', top: '10%', width: '23%' } },
  { src: oilPour, style: { left: '2%', bottom: '8%', width: '23%' } },
  { src: groveDusk, style: { right: '2%', bottom: '9%', width: '25%' } },
]

const olives = [
  { src: olive1, className: 'right-[-12px] top-[22%] h-[44px] w-[42px]' },
  { src: olive2, className: 'bottom-[18%] left-[-16px] h-[35px] w-[33px]' },
  { src: olive3, className: 'left-[-10px] top-[46%] h-[34px] w-[32px]' },
]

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

export default function ProductStory() {
  const reduced = useReducedMotion()
  return reduced ? <StaticProductStory /> : <AnimatedProductStory />
}

/* -------------------------------------------------------------------------- */
/*  Animated — snap-stepped text + floating drifting cards/olives              */
/* -------------------------------------------------------------------------- */

function AnimatedProductStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const block1Ref = useRef<HTMLDivElement>(null)
  const block2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (block1Ref.current) gsap.set(block1Ref.current, { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' })
    if (block2Ref.current) gsap.set(block2Ref.current, { opacity: 0, y: 28, scale: 0.985, filter: 'blur(6px)' })
  }, [])

  // Blur-masked crossfade (same as the homepage story).
  const swap = (el: HTMLElement | null, active: boolean, outY: number) => {
    if (!el) return
    gsap.to(el, {
      opacity: active ? 1 : 0,
      y: active ? 0 : outY,
      scale: active ? 1 : 0.985,
      filter: active ? 'blur(0px)' : 'blur(6px)',
      duration: active ? 0.7 : 0.45,
      ease: active ? 'power3.out' : 'power2.in',
      overwrite: 'auto',
    })
  }

  const applyStep = (idx: number) => {
    swap(block1Ref.current, idx === 0, -28)
    swap(block2Ref.current, idx === 1, 28)
  }

  useSnapStory(sectionRef, { steps: 2, applyStep, perStep: 175 })

  return (
    <section ref={sectionRef} className="relative h-dvh overflow-hidden bg-primary-bg">
      {desktopCards.map((card, i) => (
        <FloatCard key={`d-${i}`} card={card} hideClass="hidden md:block" />
      ))}
      {mobileCards.map((card, i) => (
        <FloatCard key={`m-${i}`} card={card} hideClass="md:hidden" />
      ))}

      {olives.map((o, i) => (
        <div key={`o-${i}`} data-olive className={`pointer-events-none absolute ${o.className}`}>
          <div data-drift className="h-full w-full will-change-transform"><img src={o.src} alt="" className="h-full w-full" /></div>
        </div>
      ))}

      <div className="absolute inset-0 z-10 flex items-center justify-center px-5 text-center md:px-[120px]">
        <div className="relative w-full max-w-[963px]">
          <div ref={block1Ref} className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <p className="font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red md:text-5xl md:leading-[74px]">
              {BLOCK_ONE.heading}
            </p>
            <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[56px]">
              {BLOCK_ONE.body}
            </p>
          </div>

          <div ref={block2Ref} className="flex flex-col items-center gap-4">
            <p className="font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red md:text-5xl md:leading-[74px]">
              {BLOCK_TWO.heading}
            </p>
            <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[56px]">
              {BLOCK_TWO.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Reduced-motion static fallback                                            */
/* -------------------------------------------------------------------------- */

function StaticProductStory() {
  return (
    <section className="flex flex-col items-center gap-16 bg-primary-bg px-6 py-24 text-center md:px-[120px]">
      {[BLOCK_ONE, BLOCK_TWO].map((block) => (
        <div key={block.heading} className="flex max-w-[963px] flex-col items-center gap-4">
          <p className="font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red md:text-5xl md:leading-[74px]">
            {block.heading}
          </p>
          <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[56px]">
            {block.body}
          </p>
        </div>
      ))}
    </section>
  )
}
