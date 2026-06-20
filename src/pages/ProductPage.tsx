import Footer from '../components/layout/Footer'
import ProductHero from '../components/product/ProductHero'
import QualityBanner from '../components/product/QualityBanner'
import ProductStory from '../components/product/ProductStory'
import QuoteBanner from '../components/home/QuoteBanner'

export default function ProductPage() {
  return (
    <div className="bg-primary-bg min-h-dvh">
      {/* Carousel hero (responsive: desktop two-rail, mobile swipeable) */}
      <ProductHero />

      {/* Quality strip */}
      <section className="px-5 py-16 md:py-24">
        <QualityBanner />
      </section>

      {/* Shared snap-step story (same on mobile + desktop) */}
      <ProductStory />

      {/* Quote banner — desktop only (cramped on mobile, so it's dropped there) */}
      <div className="hidden md:block">
        <QuoteBanner text="Cold-pressed immediately after harvest to preserve aromas and nutrients." />
      </div>
      <Footer />
    </div>
  )
}
