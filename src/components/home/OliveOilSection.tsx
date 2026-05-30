import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'

import bottleImg from '../../assets/c045bd8fd6563abcba40616cfe7066ca91b6c73f.png'

gsap.registerPlugin(ScrollTrigger)

export default function OliveOilSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const text = textRef.current
    const card = cardRef.current
    if (!section || !text || !card) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        text,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      )

      gsap.fromTo(
        card,
        { opacity: 0, y: 80, rotation: 3 },
        {
          opacity: 1,
          y: -30,
          rotation: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 80%',
            scrub: 2,
          },
        }
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="mt-[100vh] mb-[60px] flex flex-col items-center gap-6 bg-primary-bg px-6 py-6 md:mb-[120px] md:min-h-[700px] md:flex-row md:justify-center md:gap-[48px] md:px-12 md:py-16 lg:min-h-[1083px]"
    >
      {/* Mobile: bottle on top */}
      <div
        ref={cardRef}
        className="relative h-[314px] w-full max-w-[322px] overflow-hidden rounded-[14px] bg-light-beige opacity-0 md:order-2 md:h-[672px] md:max-w-[544px] md:rounded-3xl"
      >
        <img
          src={bottleImg}
          alt="Ionio olive oil bottle"
          className="absolute left-1/2 top-1/2 h-[80%] w-auto -translate-x-1/2 -translate-y-1/2 object-contain"
        />
      </div>

      <div ref={textRef} className="flex w-full max-w-[492px] flex-col gap-6 opacity-0 md:order-1 md:gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="font-batang text-center text-[24px] leading-[36px] text-primary-black md:text-left md:text-[54px] md:leading-[74px]">
            <span className="font-beth-ellen text-primary-red">Our</span>{' '}
            olive oil
          </h2>
          <p className="font-albert text-justify text-[16px] font-light leading-[30px] text-primary-black md:text-left md:text-[22px]">
            Our extra virgin olive oil is cold-pressed from organically grown
            olives cultivated on hillside groves overlooking the Ionian Sea. The
            estate has been producing olive oil since the seventeenth century.
            100% italian product
          </p>
        </div>
        <Link
          to="/product"
          className="inline-flex w-full items-center justify-center rounded bg-primary-red px-5 py-2.5 font-albert text-[16px] font-medium uppercase tracking-[1.6px] text-primary-bg no-underline md:w-fit md:text-sm md:tracking-[1.5px]"
        >
          shop now
        </Link>
      </div>
    </section>
  )
}
