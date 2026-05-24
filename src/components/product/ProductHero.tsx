import Header from '../layout/Header'
import ProductCard from './ProductCard'

import productBottle from '../../assets/7bc94a4fc8a01a0f67d6d526dddbda2b17cb7ed3.png'
import oliveGrove from '../../assets/11c84b80743ac29ad9703542f7e7cdb288b53867.png'
import pourStrip from '../../assets/45ca4212e096dc453db1ef54ebf96342cae403d6.png'

export default function ProductHero() {
  return (
    <section className="relative flex min-h-dvh flex-col gap-12 bg-primary-bg pb-6">
      <Header variant="solid" />

      <div className="flex flex-col gap-4 px-6 pt-24 md:px-6">
        <div className="flex gap-3 h-[500px] md:h-[844px]">
          <div className="relative flex-[1.25] overflow-hidden rounded">
            <img
              src={productBottle}
              alt="Ionio olive oil bottle"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative flex-1 overflow-hidden rounded">
            <img
              src={oliveGrove}
              alt="Olive grove"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          <div className="absolute bottom-[120px] right-[40px] hidden md:block">
            <ProductCard />
          </div>
        </div>

        <div className="relative h-[80px] w-full overflow-hidden md:h-[121px]">
          <img
            src={pourStrip}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="px-6 md:hidden">
        <ProductCard />
      </div>
    </section>
  )
}
