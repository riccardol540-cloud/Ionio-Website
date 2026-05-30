import { Link } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'

import logoWhite from '../../assets/62064c9c4faea5a3f654cac7d56ef39e785841fd.svg'
import logoRed from '../../assets/317f7a23593b8dc73ce4b6d4a35e9ac2af6c6d36.svg'
import { useCart } from '../../context/CartContext'

type HeaderProps = {
  variant?: 'overlay' | 'solid'
}

export default function Header({ variant = 'overlay' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)
  const { count, openCart } = useCart()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 100)

      const vh = window.innerHeight
      if (y < vh) {
        setVisible(true)
      } else {
        setVisible(y < lastScrollY.current)
      }

      lastScrollY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isOverlay = variant === 'overlay'
  const showDark = !isOverlay || scrolled

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        !visible
          ? '-translate-y-full opacity-0 pointer-events-none'
          : showDark
            ? 'bg-primary-bg/95 backdrop-blur-sm'
            : 'bg-transparent'
      }`}
    >
      {/* Mobile nav */}
      <nav className="relative flex w-full items-center justify-between px-4 py-4 md:hidden">
        <Link to="/" className="flex-shrink-0">
          <img
            src={showDark ? logoRed : logoWhite}
            alt="Ionio"
            className="h-[48px] w-auto object-contain"
          />
        </Link>
        <div className="flex items-center gap-6">
          <button
            onClick={openCart}
            className={`font-batang text-[16px] leading-5 border-none bg-transparent cursor-pointer transition-colors ${
              showDark ? 'text-primary-red' : 'text-white'
            }`}
            aria-label={`Open basket, ${count} item${count === 1 ? '' : 's'}`}
          >
            Basket ({count})
          </button>
          <button
            className={`font-batang text-[16px] leading-5 border-none bg-transparent cursor-pointer transition-colors ${
              showDark ? 'text-primary-red' : 'text-white'
            }`}
          >
            Menu
          </button>
        </div>
      </nav>

      {/* Desktop nav */}
      <nav className="relative hidden w-full items-center justify-between px-6 py-[16px] md:flex" style={{ minHeight: '101px' }}>
        <div className="flex items-center gap-16">
          <Link
            to="/"
            className={`font-baskerville text-[16px] no-underline transition-colors ${
              showDark ? 'text-primary-black' : 'text-white'
            }`}
          >
            Home
          </Link>
          <Link
            to="/product"
            className={`font-baskerville text-[16px] no-underline transition-colors ${
              showDark ? 'text-primary-black' : 'text-white'
            }`}
          >
            Products
          </Link>
        </div>

        <Link to="/" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <img
            src={showDark ? logoRed : logoWhite}
            alt="Ionio"
            className="h-[61px] w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-16">
          <button
            onClick={openCart}
            className={`font-baskerville text-[16px] border-none bg-transparent cursor-pointer transition-colors ${
              showDark ? 'text-primary-black' : 'text-white'
            }`}
            aria-label={`Open basket, ${count} item${count === 1 ? '' : 's'}`}
          >
            Basket ({count})
          </button>
        </div>
      </nav>
    </header>
  )
}
