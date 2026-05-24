import bgImage from '../../assets/3390d30c85d6d4ae4cd82c010bcc153740c77f6c.png'

type QuoteBannerProps = {
  text: string
}

export default function QuoteBanner({ text }: QuoteBannerProps) {
  return (
    <section className="relative flex aspect-[1282/685] items-center justify-center mt-[60px]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute left-[49px] top-[-20px] w-[60%] -rotate-[9deg] origin-top-left">
        <p className="font-beth-ellen text-2xl leading-[74px] text-primary-red md:text-[42px]">
          {text}
        </p>
      </div>
    </section>
  )
}
