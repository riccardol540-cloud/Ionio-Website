import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Link } from 'react-router-dom'

import { useSnapStory } from '../../hooks/useSnapStory'
import { FloatCard, type FloatCardData } from '../common/FloatCard'
import bread from '../../assets/story-bread.jpg'
import olivesCard from '../../assets/story-olives.jpg'
import tree from '../../assets/story-tree.jpg'
import oilPour from '../../assets/story-oilpour.jpg'
import olive1 from '../../assets/olive-shape-1.svg'
import olive2 from '../../assets/olive-shape-2.svg'
import olive3 from '../../assets/olive-shape-3.svg'

const TEXT_ONE = 'Our first product tells you everything you need to know about who we are.'
const TEXT_TWO =
  'A certified organic extra virgin olive oil from Pietrapaola, a historic estate in Calabria, has been produced since the seventeenth century, overlooking the Ionian Sea.'

// Scattered desktop cards — kept clear of the centred text column.
const desktopCards: FloatCardData[] = [
  { src: bread, style: { left: '5%', top: '12%', width: '13%' } },
  { src: olivesCard, style: { right: '6%', top: '10%', width: '13%' } },
  { src: tree, style: { left: '8%', bottom: '10%', width: '12%' } },
  { src: oilPour, style: { right: '7%', bottom: '11%', width: '13%' } },
]

// Mobile cards: ~20% smaller and tucked into the corners so the centred text
// stays readable through the whole scroll.
const mobileCards: FloatCardData[] = [
  { src: bread, style: { left: '2%', top: '7%', width: '25%' } },
  { src: olivesCard, style: { right: '2%', top: '10%', width: '23%' } },
  { src: tree, style: { left: '2%', bottom: '8%', width: '23%' } },
  { src: oilPour, style: { right: '2%', bottom: '9%', width: '25%' } },
]

const olives = [
  { src: olive1, className: 'right-[-12px] top-[20%] h-[44px] w-[42px]' },
  { src: olive2, className: 'bottom-[16%] left-[-16px] h-[35px] w-[33px]' },
  { src: olive3, className: 'left-[-10px] top-[44%] h-[34px] w-[32px]' },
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

export default function StorySection() {
  const reduced = useReducedMotion()
  return reduced ? <StaticStory /> : <AnimatedStory />
}

/* -------------------------------------------------------------------------- */
/*  Animated — snap-stepped text + floating drifting cards/olives              */
/* -------------------------------------------------------------------------- */

function AnimatedStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const block1Ref = useRef<HTMLDivElement>(null)
  const block2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (block1Ref.current) gsap.set(block1Ref.current, { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' })
    if (block2Ref.current) gsap.set(block2Ref.current, { opacity: 0, y: 28, scale: 0.985, filter: 'blur(6px)' })
  }, [])

  // Blur-masked crossfade (Emil): blur bridges the two overlapping states so the
  // swap reads as one morph instead of two texts dissolving. ease-out on the way
  // in (responsive), a touch quicker on the way out.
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

  // More friction than a single screen so the first block dwells and is readable
  // before it gives way to the second.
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

      <div className="absolute inset-0 z-10 flex items-center justify-center px-4 text-center md:px-[20%]">
        <div className="relative w-full max-w-[1100px]">
          {/* Block 1 — heading + intro */}
          <div ref={block1Ref} className="absolute inset-0 flex flex-col items-center justify-center gap-4 md:gap-6">
            <h2 className="font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red md:text-[48px] md:leading-[74px] md:tracking-[4.8px]">
              Our story
            </h2>
            <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[70px]">
              {TEXT_ONE}
            </p>
          </div>

          {/* Block 2 — text only + CTA */}
          <div ref={block2Ref} className="flex flex-col items-center gap-6 md:gap-8">
            <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[70px]">
              {TEXT_TWO}
            </p>
            <Link
              to="/product"
              className="inline-flex items-center justify-center rounded bg-primary-red px-7 py-3.5 font-albert text-sm font-medium uppercase tracking-[2.4px] text-primary-bg no-underline transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-[0.97] md:text-base"
            >
              shop now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Reduced-motion static fallback                                            */
/* -------------------------------------------------------------------------- */

function StaticStory() {
  return (
    <section className="flex flex-col items-center gap-10 bg-primary-bg px-5 py-24 text-center md:px-[20%]">
      <h2 className="font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red md:text-[48px] md:leading-[74px] md:tracking-[4.8px]">
        Our story
      </h2>
      <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[70px]">
        {TEXT_ONE}
      </p>
      <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[70px]">
        {TEXT_TWO}
      </p>
      <Link
        to="/product"
        className="inline-flex items-center justify-center rounded bg-primary-red px-7 py-3.5 font-albert text-sm font-medium uppercase tracking-[2.4px] text-primary-bg no-underline md:text-base"
      >
        shop now
      </Link>
    </section>
  )
}
