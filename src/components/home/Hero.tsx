import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from '../layout/Header'
import heroFallback from '../../assets/351d58880ddcbf677735d0fe7a04b78f72e71de5.png'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const exploreRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          exploreRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: 'power2.out' },
          '-=0.3'
        )

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          y: -150,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex h-dvh flex-col items-center justify-center overflow-hidden px-6 md:px-12"
    >
      <div
        ref={bgRef}
        className="absolute inset-[-150px_0_0_0]"
      >
        {import.meta.env.VITE_PREVIEW ? (
          <img
            src={heroFallback}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            src="/hero-video.mp4"
          />
        )}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <Header variant="overlay" />

      <div className="relative z-10 flex flex-col items-center gap-11 text-center text-white">
        <div className="flex flex-col items-center gap-2">
          <h1
            ref={titleRef}
            className="font-batang text-[42px] leading-[36px] tracking-[2.1px] opacity-0 md:text-7xl md:leading-[0.7] md:tracking-[3.6px]"
          >
            FROM ITALY
          </h1>
          <p
            ref={subtitleRef}
            className="font-beth-ellen text-[32px] leading-[24px] tracking-[1.6px] opacity-0 md:text-5xl md:leading-[0.7] md:tracking-[2.4px]"
          >
            to your table
          </p>
        </div>
        <p
          ref={descRef}
          className="font-batang text-[20px] leading-normal opacity-0 md:max-w-[604px] md:text-2xl"
        >
          Produzione di olio d&apos;oliva: un&apos;arte antica che richiede
          passione e dedizione.
        </p>
      </div>

      <div
        ref={exploreRef}
        className="absolute bottom-9 z-10 flex flex-col items-center gap-2 opacity-0"
      >
        <p className="font-albert text-base text-white">EXPLORE</p>
        <svg
          width="24"
          height="12"
          viewBox="0 0 24 12"
          fill="none"
          className="animate-bounce"
        >
          <path d="M2 2L12 10L22 2" stroke="white" strokeWidth="2" />
        </svg>
      </div>
    </section>
  )
}
