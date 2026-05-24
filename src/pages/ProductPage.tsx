import Footer from '../components/layout/Footer'
import ProductHero from '../components/product/ProductHero'
import MoltoFiko from '../components/product/MoltoFiko'
import QuoteBanner from '../components/home/QuoteBanner'

export default function ProductPage() {
  return (
    <div className="bg-primary-bg min-h-dvh">
      <ProductHero />
      <MoltoFiko />
      <QuoteBanner text="Cold-pressed immediately after harvest to preserve aromas and nutrients." />
      <Footer />
    </div>
  )
}
