import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'

import card1 from '../../assets/3390d30c85d6d4ae4cd82c010bcc153740c77f6c.png'
import card2 from '../../assets/351d58880ddcbf677735d0fe7a04b78f72e71de5.png'
import card3 from '../../assets/11c84b80743ac29ad9703542f7e7cdb288b53867.png'
import olive1 from '../../assets/olive-shape-1.svg'
import olive2 from '../../assets/olive-shape-2.svg'
import olive3 from '../../assets/olive-shape-3.svg'

gsap.registerPlugin(ScrollTrigger)

const TEXT_ONE = 'Our first product tells you everything you need to know about who we are.'
const TEXT_TWO =
  'A certified organic extra virgin olive oil from Pietrapaola, a historic estate in Calabria, has been produced since the seventeenth century, overlooking the Ionian Sea.'

// Fewer, scattered desktop cards (was 8 — too messy).
const desktopCards = [
  { src: card3, style: { left: '5%', top: '12%', width: '14%' } as const },
  { src: card1, style: { right: '6%', top: '9%', width: '15%' } as const },
  { src: card2, style: { left: '9%', top: '58%', width: '13%' } as const },
  { src: card1, style: { right: '7%', top: '62%', width: '15%' } as const },
  { src: card3, style: { left: '45%', top: '79%', width: '12%' } as const },
]

const mobileCards = [
  { src: card3, style: { right: '5%', top: '9%', width: '32%' } as const },
  { src: card1, style: { left: '5%', top: '26%', width: '30%' } as const },
  { src: card2, style: { right: '7%', top: '66%', width: '30%' } as const },
  { src: card1, style: { left: '6%', top: '73%', width: '30%' } as const },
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
  const sectionRef = useRef<HTMLDivElement>(null)
  const text1Ref = useRef<HTMLDivElement>(null)
  const text2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current
      const text1 = text1Ref.current
      const text2 = text2Ref.current
      if (!section || !text1 || !text2) return

      gsap.set(text1, { opacity: 1, y: 0 })
      gsap.set(text2, { opacity: 0, y: 42 })

      const floaters = section.querySelectorAll<HTMLElement>('[data-floatcard], [data-olive]')
      gsap.from(floaters, { opacity: 0, y: 24, duration: 0.6, stagger: 0.05, ease: 'power3.out' })

      const current = { step: 0 }
      const applyStep = (idx: number) => {
        gsap.to(text1, { opacity: idx === 0 ? 1 : 0, y: idx === 0 ? 0 : -40, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
        gsap.to(text2, { opacity: idx === 1 ? 1 : 0, y: idx === 1 ? 0 : 42, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=200%',
        pin: true,
        anticipatePin: 1,
        snap: { snapTo: [0, 1], duration: { min: 0.18, max: 0.4 }, ease: 'power2.inOut', directional: true },
        onUpdate: (self) => {
          const idx = self.progress >= 0.5 ? 1 : 0
          if (idx !== current.step) {
            current.step = idx
            applyStep(idx)
          }
        },
      })

      /* time-based autonomous drift → the floaty feel from the mobile experience */
      section.querySelectorAll<HTMLElement>('[data-drift]').forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? -12 : 12,
          x: i % 2 ? -6 : 6,
          rotation: i % 2 ? -2.5 : 2.5,
          duration: 5 + (i % 4) * 1.3,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative h-dvh overflow-hidden bg-primary-bg">
      {/* floating photo cards */}
      {desktopCards.map((card, i) => (
        <div key={`d-${i}`} data-floatcard className="pointer-events-none absolute hidden overflow-hidden rounded-lg md:block" style={card.style}>
          <div data-drift className="will-change-transform"><img src={card.src} alt="" className="h-auto w-full object-cover" /></div>
        </div>
      ))}
      {mobileCards.map((card, i) => (
        <div key={`m-${i}`} data-floatcard className="pointer-events-none absolute overflow-hidden rounded-md md:hidden" style={card.style}>
          <div data-drift className="will-change-transform"><img src={card.src} alt="" className="h-auto w-full object-cover" /></div>
        </div>
      ))}

      {/* drifting red olives */}
      {olives.map((o, i) => (
        <div key={`o-${i}`} data-olive className={`pointer-events-none absolute ${o.className}`}>
          <div data-drift className="h-full w-full will-change-transform"><img src={o.src} alt="" className="h-full w-full" /></div>
        </div>
      ))}

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center md:px-[20%]">
        <div className="flex w-full flex-col items-center">
          <h2 className="mb-[16px] font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red md:mb-[24px] md:text-[48px] md:leading-[74px] md:tracking-[4.8px]">
            Our story
          </h2>

          <div className="relative w-full">
            <div ref={text1Ref} className="absolute inset-0 flex items-center justify-center">
              <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[70px]">
                {TEXT_ONE}
              </p>
            </div>

            <div ref={text2Ref} className="flex flex-col items-center gap-6 md:gap-8">
              <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[70px]">
                {TEXT_TWO}
              </p>
              <Link
                to="/product"
                className="mt-4 inline-flex items-center justify-center rounded bg-primary-red px-7 py-3.5 font-albert text-sm font-medium uppercase tracking-[2.4px] text-primary-bg no-underline transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] md:text-base"
              >
                shop now
              </Link>
            </div>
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
