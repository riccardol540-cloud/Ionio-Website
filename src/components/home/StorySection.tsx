import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import card1 from '../../assets/3390d30c85d6d4ae4cd82c010bcc153740c77f6c.png'
import card2 from '../../assets/351d58880ddcbf677735d0fe7a04b78f72e71de5.png'
import card3 from '../../assets/11c84b80743ac29ad9703542f7e7cdb288b53867.png'

gsap.registerPlugin(ScrollTrigger)

const desktopCards = [
  { src: card3, style: { left: '3%', top: '5%', width: '15%' } as const, yEnd: -1200, scrub: 0.6, rotate: 2, xDrift: 8 },
  { src: card1, style: { right: '3%', top: '10%', width: '15%' } as const, yEnd: -1400, scrub: 0.8, rotate: -2, xDrift: -10 },
  { src: card2, style: { left: '3%', top: '75%', width: '15%' } as const, yEnd: -1500, scrub: 0.7, rotate: -2, xDrift: 6 },
  { src: card1, style: { right: '3%', top: '70%', width: '18%' } as const, yEnd: -1300, scrub: 0.9, rotate: 2, xDrift: -8 },
  { src: card1, style: { left: '3%', top: '150%', width: '15%' } as const, yEnd: -1400, scrub: 0.65, rotate: -1, xDrift: 10 },
  { src: card3, style: { right: '3%', top: '145%', width: '15%' } as const, yEnd: -1500, scrub: 0.85, rotate: 3, xDrift: -12 },
  { src: card2, style: { left: '3%', top: '220%', width: '15%' } as const, yEnd: -1600, scrub: 0.75, rotate: 2, xDrift: 5 },
  { src: card1, style: { right: '3%', top: '215%', width: '18%' } as const, yEnd: -1400, scrub: 0.95, rotate: -2, xDrift: -7 },
]

const mobileCards = [
  { src: card1, style: { left: '4%', top: '55%', width: '33%' } as const, yEnd: -900, scrub: 0.6, rotate: -2, xDrift: 5 },
  { src: card3, style: { right: '4%', top: '-10%', width: '33%' } as const, yEnd: -800, scrub: 0.8, rotate: 2, xDrift: -6 },
  { src: card2, style: { left: '4%', top: '140%', width: '33%' } as const, yEnd: -1000, scrub: 0.7, rotate: 3, xDrift: 4 },
  { src: card1, style: { right: '4%', top: '120%', width: '33%' } as const, yEnd: -850, scrub: 0.85, rotate: -1, xDrift: -5 },
]

export default function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const text1Ref = useRef<HTMLDivElement>(null)
  const text2Ref = useRef<HTMLDivElement>(null)
  const desktopCardsRef = useRef<(HTMLDivElement | null)[]>([])
  const mobileCardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    const heading = headingRef.current
    const text1 = text1Ref.current
    const text2 = text2Ref.current
    if (!section || !heading || !text1 || !text2) return

    const ctx = gsap.context(() => {
      gsap.set(text2, { opacity: 0, y: 60 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=800%',
          pin: true,
          scrub: 1,
        },
      })

      tl.to(text1, { opacity: 0, y: -60, duration: 0.04 }, 0.12)
        .to(heading, { opacity: 0, y: -30, duration: 0.03 }, 0.15)
        .to(text2, { opacity: 1, y: 0, duration: 0.04 }, 0.18)

      const animateCards = (refs: (HTMLDivElement | null)[], cardData: { yEnd: number; scrub: number; rotate: number; xDrift: number }[]) => {
        refs.forEach((card, i) => {
          if (!card) return
          const c = cardData[i]
          gsap.fromTo(card, { y: 0 }, {
            y: c.yEnd,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top top', end: '+=800%', scrub: c.scrub },
          })
          gsap.to(card, {
            rotation: c.rotate,
            x: c.xDrift,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top top', end: '+=800%', scrub: c.scrub + 0.5 },
          })
        })
      }

      animateCards(desktopCardsRef.current, desktopCards)
      animateCards(mobileCardsRef.current, mobileCards)
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-dvh bg-primary-bg"
    >
      {/* Desktop cards */}
      {desktopCards.map((card, i) => (
        <div
          key={`d-${i}`}
          ref={(el) => { desktopCardsRef.current[i] = el }}
          className="absolute hidden overflow-hidden rounded-lg md:block"
          style={card.style}
        >
          <img src={card.src} alt="" className="h-auto w-full object-cover" />
        </div>
      ))}

      {/* Mobile cards */}
      {mobileCards.map((card, i) => (
        <div
          key={`m-${i}`}
          ref={(el) => { mobileCardsRef.current[i] = el }}
          className="absolute overflow-hidden rounded-md md:hidden"
          style={card.style}
        >
          <img src={card.src} alt="" className="h-auto w-full object-cover" />
        </div>
      ))}

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center md:px-[20%]">
        <div className="flex w-full flex-col items-center">
          <h2
            ref={headingRef}
            className="mb-[16px] font-beth-ellen text-[24px] leading-[32px] tracking-[2.4px] text-primary-red md:mb-[24px] md:text-[48px] md:leading-[74px] md:tracking-[4.8px]"
          >
            Our story
          </h2>

          <div className="relative w-full">
            <div ref={text1Ref} className="absolute inset-0 flex items-center justify-center">
              <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[70px]">
                Our first product tells you everything you need to know about
                who we are.
              </p>
            </div>

            <div ref={text2Ref} className="flex flex-col items-center gap-6 md:gap-8">
              <p className="font-batang text-[20px] leading-[36px] tracking-[2px] text-primary-black md:text-[42px] md:leading-[70px]">
                A certified organic extra virgin olive oil from Pietrapaola, a
                historic estate in Calabria, has been produced since the
                seventeenth century, overlooking the Ionian Sea.
              </p>
              <a
                href="/product"
                className="mt-4 inline-flex items-center justify-center rounded bg-primary-red px-7 py-3.5 font-albert text-sm font-medium uppercase tracking-[2.4px] text-primary-bg no-underline md:text-base"
              >
                shop now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
