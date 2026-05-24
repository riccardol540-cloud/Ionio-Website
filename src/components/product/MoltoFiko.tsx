import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import card1 from '../../assets/3390d30c85d6d4ae4cd82c010bcc153740c77f6c.png'
import card2 from '../../assets/351d58880ddcbf677735d0fe7a04b78f72e71de5.png'
import card3 from '../../assets/11c84b80743ac29ad9703542f7e7cdb288b53867.png'

gsap.registerPlugin(ScrollTrigger)

const floatingCards = [
  { src: card3, className: 'top-[73px] left-[52px] w-[219px] h-[280px]', delay: 0 },
  { src: card1, className: 'top-[177px] right-[74px] w-[332px] h-[423px]', delay: 0.15 },
  { src: card2, className: 'bottom-[0] left-[52px] w-[220px] h-[280px]', delay: 0.3 },
  { src: card1, className: 'bottom-[0] right-[74px] w-[220px] h-[280px]', delay: 0.45 },
]

export default function MoltoFiko() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(
          card,
          { y: 30 + i * 10 },
          {
            y: -40 - i * 15,
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1 + floatingCards[i].delay * 2,
            },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[1237px] items-center justify-center overflow-hidden bg-primary-bg px-6 md:px-[120px]"
    >
      {floatingCards.map((card, i) => (
        <div
          key={i}
          ref={(el) => { cardsRef.current[i] = el }}
          className={`absolute hidden rounded-lg overflow-hidden md:block ${card.className}`}
        >
          <img
            src={card.src}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex max-w-[963px] flex-col items-center gap-8 text-center">
        <p className="font-beth-ellen text-3xl text-primary-red md:text-5xl">
          Molto fiko
        </p>
        <p className="font-batang text-2xl leading-[1.17] tracking-[-6px] text-primary-black md:text-[60px] md:leading-[70px]">
          L&apos;olio d&apos;oliva calabrese è un tesoro della tradizione,
          prodotto con olive raccolte a mano nei soleggiati uliveti della
          regione.
        </p>
        <a
          href="/product"
          className="mt-4 inline-flex items-center justify-center rounded bg-primary-red px-7 py-3.5 font-albert text-sm font-medium uppercase tracking-[2.4px] text-primary-bg no-underline md:text-base"
        >
          shop now
        </a>
      </div>
    </section>
  )
}
