import { useEffect, useState } from 'react'
import Header from '../layout/Header'
import ProductCard from './ProductCard'

import productBottle from '../../assets/7bc94a4fc8a01a0f67d6d526dddbda2b17cb7ed3.png'
import oliveGrove from '../../assets/11c84b80743ac29ad9703542f7e7cdb288b53867.png'
import olivesHands from '../../assets/3390d30c85d6d4ae4cd82c010bcc153740c77f6c.png'
import courtyard from '../../assets/351d58880ddcbf677735d0fe7a04b78f72e71de5.png'

const carouselImages = [
  { src: productBottle, alt: 'Ionio olive oil bottle' },
  { src: oliveGrove, alt: 'Olive oil poured onto bread' },
  { src: olivesHands, alt: 'Fresh olives held during harvest' },
  { src: courtyard, alt: 'Olive trees in Calabria' },
]

type Direction = 'next' | 'previous'

const wrapIndex = (index: number) => (
  (index + carouselImages.length) % carouselImages.length
)

type RailPanelProps = {
  indices: number[]
  transform: string
  animate: boolean
  onTransitionEnd?: () => void
}

function RailPanel({ indices, transform, animate, onTransitionEnd }: RailPanelProps) {
  return (
    <div
      className={`flex h-full ${animate ? 'transition-transform duration-[820ms] ease-[cubic-bezier(0.22,1,0.36,1)]' : ''}`}
      style={{
        width: `${indices.length * 100}%`,
        transform,
      }}
      onTransitionEnd={onTransitionEnd}
    >
      {indices.map((index, position) => {
        const image = carouselImages[index]
        return (
          <img
            key={`${image.src}-${position}`}
            src={image.src}
            alt={image.alt}
            className="h-full shrink-0 object-cover"
            style={{ width: `${100 / indices.length}%` }}
          />
        )
      })}
    </div>
  )
}

export default function ProductHero() {
  const [activeImage, setActiveImage] = useState(0)
  const [pendingImage, setPendingImage] = useState<number | null>(null)
  const [direction, setDirection] = useState<Direction>('next')
  const [isSliding, setIsSliding] = useState(false)
  const [hasStartedSlide, setHasStartedSlide] = useState(false)

  useEffect(() => {
    if (!isSliding) return
    const frame = window.requestAnimationFrame(() => {
      setHasStartedSlide(true)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [isSliding])

  const startSlide = (nextDirection: Direction) => {
    if (isSliding) return
    setDirection(nextDirection)
    setPendingImage(wrapIndex(activeImage + (nextDirection === 'next' ? 1 : -1)))
    setHasStartedSlide(false)
    setIsSliding(true)
  }

  const completeSlide = () => {
    if (pendingImage === null) return
    setActiveImage(pendingImage)
    setPendingImage(null)
    setIsSliding(false)
    setHasStartedSlide(false)
  }

  const nextImage = (activeImage + 1) % carouselImages.length
  const visiblePending = pendingImage ?? activeImage
  const leftIndices = isSliding && direction === 'previous'
    ? [visiblePending, activeImage]
    : isSliding
      ? [activeImage, visiblePending]
      : [activeImage]
  const rightIndices = isSliding && direction === 'previous'
    ? [wrapIndex(visiblePending + 1), nextImage]
    : isSliding
      ? [nextImage, wrapIndex(visiblePending + 1)]
      : [nextImage]
  const railTransform = !isSliding
    ? 'translate3d(0, 0, 0)'
    : direction === 'next'
      ? `translate3d(${hasStartedSlide ? '-50%' : '0%'}, 0, 0)`
      : `translate3d(${hasStartedSlide ? '0%' : '-50%'}, 0, 0)`

  return (
    <section className="relative flex h-dvh min-h-[640px] flex-col overflow-hidden bg-primary-bg">
      <Header variant="solid" />

      <div className="flex min-h-0 flex-1 flex-col px-4 pb-6 pt-[86px] md:px-6 md:pb-[15px] md:pt-[117px]">
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-[756fr_620fr] md:gap-4">
          <div className="relative min-h-[260px] overflow-hidden rounded">
            <RailPanel
              indices={leftIndices}
              transform={railTransform}
              animate={isSliding && hasStartedSlide}
              onTransitionEnd={completeSlide}
            />

            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => startSlide('previous')}
                className="group flex size-10 cursor-pointer items-center justify-center rounded-full border border-primary-red/70 bg-primary-bg/80 text-primary-red shadow-sm backdrop-blur transition hover:bg-primary-red hover:text-primary-bg"
                aria-label="Show previous product image"
              >
                <svg
                  aria-hidden="true"
                  className="size-4 transition group-hover:-translate-x-0.5"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => startSlide('next')}
                className="group flex size-10 cursor-pointer items-center justify-center rounded-full border border-primary-red/70 bg-primary-bg/80 text-primary-red shadow-sm backdrop-blur transition hover:bg-primary-red hover:text-primary-bg"
                aria-label="Show next product image"
              >
                <svg
                  aria-hidden="true"
                  className="size-4 transition group-hover:translate-x-0.5"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative hidden min-h-0 overflow-hidden rounded md:block">
            <RailPanel
              indices={rightIndices}
              transform={railTransform}
              animate={isSliding && hasStartedSlide}
            />
            <div className="absolute inset-0 bg-black/20" />

            <div className="absolute bottom-4 right-4 w-[399px] origin-bottom-right max-[900px]:scale-[0.78] [@media(max-height:680px)]:scale-[0.78] [@media(max-height:760px)]:scale-90">
              <ProductCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
