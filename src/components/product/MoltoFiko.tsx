import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import QualityBanner from './QualityBanner'

import card1 from '../../assets/3390d30c85d6d4ae4cd82c010bcc153740c77f6c.png'
import card2 from '../../assets/351d58880ddcbf677735d0fe7a04b78f72e71de5.png'
import card3 from '../../assets/11c84b80743ac29ad9703542f7e7cdb288b53867.png'

gsap.registerPlugin(ScrollTrigger)

// Zigzag scatter: alternating sides, varied vertical anchors + rotations so the
// cards read as a loose, organic spread rather than two vertical columns.
const desktopCards = [
  { src: card3, className: 'left-[6%] top-[8%] h-[230px] w-[180px] min-[1440px]:h-[300px] min-[1440px]:w-[235px]', yEnd: -980, scrub: 0.62, rotate: -4, xDrift: 14 },
  { src: card1, className: 'right-[8%] top-[19%] h-[280px] w-[220px] min-[1440px]:right-[10%] min-[1440px]:h-[400px] min-[1440px]:w-[314px]', yEnd: -1130, scrub: 0.82, rotate: 3, xDrift: -16 },
  { src: card2, className: 'left-[13%] top-[45%] h-[200px] w-[158px] min-[1440px]:h-[270px] min-[1440px]:w-[212px]', yEnd: -1020, scrub: 0.72, rotate: 5, xDrift: 11 },
  { src: card1, className: 'right-[6%] bottom-[11%] h-[220px] w-[172px] min-[1440px]:right-[9%] min-[1440px]:h-[290px] min-[1440px]:w-[228px]', yEnd: -1080, scrub: 0.9, rotate: -3, xDrift: -12 },
  { src: card3, className: 'left-[4%] bottom-[7%] h-[170px] w-[134px] min-[1440px]:h-[230px] min-[1440px]:w-[182px]', yEnd: -900, scrub: 0.68, rotate: 4, xDrift: 9 },
]

export default function MoltoFiko() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const qualityRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLParagraphElement>(null)
  const slot1Ref = useRef<HTMLDivElement>(null)
  const slot2Ref = useRef<HTMLDivElement>(null)
  const cardsLayerRef = useRef<HTMLDivElement>(null)
  const desktopCardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current
      const quality = qualityRef.current
      const heading = headingRef.current
      const slot1 = slot1Ref.current
      const slot2 = slot2Ref.current
      const cardsLayer = cardsLayerRef.current
      if (!section || !quality || !heading || !slot1 || !slot2 || !cardsLayer) return

      gsap.set([heading, slot1, slot2], { opacity: 0 })
      gsap.set(cardsLayer, { opacity: 1 })
      gsap.set(quality, { opacity: 1, y: 24 })
      gsap.set([slot1, slot2], { y: 60 })
      gsap.set(heading, { y: 20 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=560%',
          pin: true,
          scrub: 1,
        },
      })

      tl.to(quality, { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' }, 0)
        .to(quality, { opacity: 0, y: -120, duration: 0.09, ease: 'power2.in' }, 0.07)
        .to(heading, { opacity: 1, y: 0, duration: 0.07, ease: 'expo.out' }, 0.18)
        // Block 1: in -> dwell (0.32–0.50) -> out
        .to(slot1, { opacity: 1, y: 0, duration: 0.08, ease: 'expo.out' }, 0.24)
        .to(slot1, { opacity: 0, y: -55, duration: 0.08, ease: 'power2.in' }, 0.50)
        // Block 2: in by ~0.66 -> long dwell to the end (more read time)
        .to(slot2, { opacity: 1, y: 0, duration: 0.08, ease: 'expo.out' }, 0.58)

      desktopCardsRef.current.forEach((card, i) => {
        if (!card) return
        const c = desktopCards[i]
        gsap.fromTo(
          card,
          { y: 0 },
          {
            y: c.yEnd,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top top', end: '+=560%', scrub: c.scrub },
          }
        )
        gsap.to(card, {
          rotation: c.rotate,
          x: c.xDrift,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: '+=560%', scrub: c.scrub + 0.35 },
        })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative h-dvh overflow-hidden bg-primary-bg">
      <div ref={cardsLayerRef} className="absolute inset-0">
        {desktopCards.map((card, i) => (
          <div
            key={`desktop-${i}`}
            ref={(el) => { desktopCardsRef.current[i] = el }}
            className={`absolute overflow-hidden rounded-lg ${card.className}`}
          >
            <img src={card.src} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      <div
        ref={qualityRef}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-12 px-5 text-center"
      >
        <p className="font-beth-ellen text-[30px] leading-[48px] text-primary-red md:text-5xl md:leading-[74px]">
          Crafted with care
        </p>
        <QualityBanner />
      </div>

      <div className="absolute inset-0 z-10 flex items-center justify-center px-5 text-center md:px-[120px]">
        <div className="flex w-full max-w-[963px] flex-col items-center">
          <p
            ref={headingRef}
            className="mb-4 font-beth-ellen text-[30px] leading-[48px] text-primary-red md:text-5xl md:leading-[74px]"
          >
            From Calabria
          </p>

          <div className="relative w-full">
            <div ref={slot1Ref} className="absolute inset-0 flex items-center justify-center">
              <p className="mx-auto max-w-[760px] font-batang text-[25px] leading-[42px] tracking-[0] text-primary-black md:text-[42px] md:leading-[56px] lg:text-[48px] lg:leading-[62px] min-[1440px]:max-w-[963px] min-[1440px]:text-[56px] min-[1440px]:leading-[68px]">
                Our extra virgin olive oil begins in Calabria, where organic
                olives are harvested with care and pressed while the fruit is at
                its freshest.
              </p>
            </div>

            <div ref={slot2Ref} className="flex flex-col items-center gap-7 md:gap-9">
              <p className="mx-auto max-w-[760px] font-batang text-[25px] leading-[42px] tracking-[0] text-primary-black md:text-[42px] md:leading-[56px] lg:text-[48px] lg:leading-[62px] min-[1440px]:max-w-[963px] min-[1440px]:text-[56px] min-[1440px]:leading-[68px]">
                Cold extraction preserves the green aroma, peppery finish, and
                smooth body, ready for finishing dishes, dipping bread, and
                everyday cooking.
              </p>
              <Link
                to="/product"
                className="inline-flex w-[190px] items-center justify-center rounded bg-primary-red px-7 py-3.5 font-baskerville text-base uppercase tracking-[0] text-primary-bg no-underline transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] md:w-[266px] md:text-[23px]"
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
