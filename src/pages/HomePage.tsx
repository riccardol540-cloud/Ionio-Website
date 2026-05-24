import Footer from '../components/layout/Footer'
import Hero from '../components/home/Hero'
import StorySection from '../components/home/StorySection'
import OliveOilSection from '../components/home/OliveOilSection'
import QuoteBanner from '../components/home/QuoteBanner'

export default function HomePage() {
  return (
    <div className="bg-primary-bg min-h-dvh">
      <Hero />
      <StorySection />
      <OliveOilSection />
      <QuoteBanner text="From Calabrian groves to your table" />
      <Footer />
    </div>
  )
}
