import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type SnapStoryOptions = {
  /** Number of discrete text steps (>= 2). */
  steps: number
  /** Crossfade/translate the text blocks for the given step index. */
  applyStep: (idx: number) => void
  /** Scroll length per transition, as a % of viewport height. Default 100 (≈ one screen / step). */
  perStep?: number
}

/**
 * Shared scroll mechanic for the site's "story" sections (home + product).
 *
 * One clear scroll movement advances to the next text block (snap steps). The
 * floating photo cards are absolutely positioned over the whole pinned wrapper —
 * they are NOT attached to a single text block. Their motion is:
 *   • ambient sine drift on the inner `[data-drift]` wrappers (the floaty feel), and
 *   • a slow per-step shift on the outer `[data-floatcard]` wrappers, so they gently
 *     "follow" the scroll movement between blocks.
 * Nothing is scrubbed 1:1 to raw scroll, which is what made the old desktop cards
 * feel like they floated in the wrong way.
 *
 * Animations only run when the user has no reduced-motion preference; render a
 * static fallback for reduced motion at the component level.
 */
export function useSnapStory(
  sectionRef: React.RefObject<HTMLElement | null>,
  { steps, applyStep, perStep = 100 }: SnapStoryOptions
) {
  // Keep applyStep current without re-running the ScrollTrigger setup every render.
  const applyRef = useRef(applyStep)
  useEffect(() => {
    applyRef.current = applyStep
  }, [applyStep])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lastStep = Math.max(1, steps - 1)
      const snapTo = Array.from({ length: steps }, (_, i) => i / lastStep)

      const floatCards = Array.from(section.querySelectorAll<HTMLElement>('[data-floatcard]'))
      const drifters = section.querySelectorAll<HTMLElement>('[data-drift]')

      /* gentle entrance for the floating elements */
      gsap.from(section.querySelectorAll<HTMLElement>('[data-floatcard], [data-olive]'), {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
      })

      /* Smoothed parallax — the cards follow scroll progress with a slight lag, so
         the very first scroll movement (the friction before the text snaps) already
         nudges the cards and the whole thing reads as one smooth motion. Cards drift
         gently UPWARD as you scroll down, which also keeps the lower cards from being
         clipped by the section's bottom edge. */
      const yTo = floatCards.map((el) => gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' }))
      const xTo = floatCards.map((el) => gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' }))
      const parallax = (p: number) => {
        floatCards.forEach((_, i) => {
          const amp = 26 + (i % 3) * 12 // 26–50px, varied per card
          yTo[i](-p * amp)
          xTo[i](p * (i % 2 ? -8 : 8))
        })
      }

      const state = { step: 0 }
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${perStep * lastStep}%`,
        pin: true,
        anticipatePin: 1,
        snap: {
          snapTo,
          duration: { min: 0.18, max: 0.4 },
          ease: 'power2.inOut',
          directional: true,
        },
        onUpdate: (self) => {
          parallax(self.progress)
          const idx = Math.round(self.progress * lastStep)
          if (idx !== state.step) {
            state.step = idx
            applyRef.current(idx)
          }
        },
      })

      /* ambient autonomous drift (the floaty feel — independent of scroll) */
      drifters.forEach((el, i) => {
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
  }, [sectionRef, steps, perStep])
}
