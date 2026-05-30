import Footer from '../components/layout/Footer'
import ProductHero from '../components/product/ProductHero'
import MoltoFiko from '../components/product/MoltoFiko'
import MobileProductExperience from '../components/product/MobileProductExperience'
import QuoteBanner from '../components/home/QuoteBanner'

export default function ProductPage() {
  return (
    <div className="bg-primary-bg min-h-dvh">
      {/* Mobile: scroll-driven card morph + stepped text + footer (self-contained) */}
      <div className="md:hidden">
        <MobileProductExperience />
      </div>

      {/* Desktop: carousel hero + pinned text animation + quote + footer */}
      <div className="hidden md:block">
        <ProductHero />
        <div className="md:pt-36 lg:pt-44">
          <MoltoFiko />
        </div>
        <div className="md:pt-40 lg:pt-48">
          <QuoteBanner text="Cold-pressed immediately after harvest to preserve aromas and nutrients." />
        </div>
        <div className="md:pt-24">
          <Footer />
        </div>
      </div>
    </div>
  )
}
