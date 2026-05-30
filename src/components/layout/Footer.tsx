import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'

import logoSmall from '../../assets/361890e948904ce3b548cb6a1f7efefa49925325.svg'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        footer,
        { y: 200, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 100%',
            end: 'top 40%',
            scrub: 0.8,
          },
        }
      )
    }, footer)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-primary-bg px-4 pb-4 pt-6 md:px-12 md:pb-6 md:pt-8">
      <div className="mx-auto max-w-[1330px]">
        <div className="mb-6 h-px w-full bg-primary-black/20 md:mb-12" />

        {/* Mobile: stacked columns */}
        <div className="flex flex-col gap-6 md:hidden">
          <div className="flex gap-8">
            <div className="flex flex-col gap-3">
              <p className="font-beth-ellen text-[10px] lowercase tracking-[2.4px] text-primary-red">
                explore
              </p>
              <Link to="/product" className="font-baskerville text-[12px] text-primary-black no-underline">
                Our oil
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-beth-ellen text-[10px] lowercase tracking-[2.4px] text-primary-red">
                contact
              </p>
              <p className="font-baskerville text-[12px] text-primary-black">
                info@ionio-oil.com
              </p>
              <a href="#" className="font-baskerville text-[12px] text-primary-black no-underline">
                Instagram
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-beth-ellen text-[10px] lowercase tracking-[2.4px] text-primary-red">
                support
              </p>
              <p className="font-baskerville text-[12px] text-primary-black">
                Terms &amp; Conditions
              </p>
              <p className="font-baskerville text-[12px] text-primary-black">
                Privacy Policy
              </p>
              <p className="font-baskerville text-[12px] text-primary-black">
                Shipping &amp; Returns
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-primary-black/20" />
          <div className="flex items-end justify-between">
            <p className="font-baskerville text-[10px] text-primary-black">
              Copyright &copy;2026 Ionio Oil
            </p>
            <img src={logoSmall} alt="Ionio" className="h-4 w-auto object-contain" />
          </div>
        </div>

        {/* Desktop: three columns */}
        <div className="hidden md:flex md:flex-row md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="font-beth-ellen text-xs lowercase tracking-[2.4px] text-primary-red">
              explore
            </p>
            <Link to="/product" className="font-baskerville text-base text-primary-black no-underline">
              Our oil
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-beth-ellen text-xs lowercase tracking-[2.4px] text-primary-red">
              contact
            </p>
            <p className="font-baskerville text-base text-primary-black">
              info@ionio-oil.com
            </p>
            <a href="#" className="font-baskerville text-base text-primary-black no-underline">
              Instagram
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-beth-ellen text-xs lowercase tracking-[2.4px] text-primary-red">
              support
            </p>
            <p className="font-baskerville text-base text-primary-black">
              Terms &amp; Conditions
            </p>
            <p className="font-baskerville text-base text-primary-black">
              Privacy Policy
            </p>
            <p className="font-baskerville text-base text-primary-black">
              Shipping &amp; Returns
            </p>
          </div>
        </div>

        <div className="mt-6 hidden md:block md:mt-12">
          <div className="mb-6 h-px w-full bg-primary-black/20" />
          <div className="flex items-end justify-between">
            <p className="font-baskerville text-sm text-primary-black">
              Copyright &copy;2026 Ionio Oil
            </p>
            <img src={logoSmall} alt="Ionio" className="h-4 w-auto object-contain" />
          </div>
        </div>
      </div>
    </footer>
  )
}
