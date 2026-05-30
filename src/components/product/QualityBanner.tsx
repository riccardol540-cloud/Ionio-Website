const qualityItems = [
  {
    title: '100% Organic',
    text: 'Certified organic olive oil, free from chemicals.',
    icon: (
      <path d="M6 18C6.5 9.5 12 5 22 4C21 14 16.5 19.5 8 20M6 18C9 14 13 11 18 9" />
    ),
  },
  {
    title: 'Cold Pressed',
    text: 'Extracted at low temperature to preserve nutrients.',
    icon: (
      <>
        <path d="M9 16C5.5 14 4.5 10 7 7C10.5 8 12 11 10.5 14.5" />
        <path d="M15 17C12 14 12.5 9.5 16 7.5C19 10 19.5 14 17 17" />
        <path d="M11 10C13 7.5 15.5 6.5 19 7" />
      </>
    ),
  },
  {
    title: '100% Italian',
    text: 'Produced and bottled in Calabria, Italy.',
    icon: (
      <path d="M12 3C14 4.5 15 6 14 8C16.5 9 18 11 17 13.5C15 14 14 16 15 18.5C13 19 12 21 10 21C10.5 18 8 17.5 8 15C10 13.5 8 11.5 9.5 9.5C11 7.5 10 5 12 3Z" />
    ),
  },
  {
    title: 'Premium Quality',
    text: 'Superior category olive oil, with a rich, smooth taste.',
    icon: (
      <path d="M12 3C16 8 19 12 19 16A7 7 0 0 1 5 16C5 12 8 8 12 3Z" />
    ),
  },
]

export default function QualityBanner() {
  return (
    <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
      {qualityItems.map((item) => (
        <div key={item.title} className="flex flex-col items-center gap-5 text-center">
          <svg
            aria-hidden="true"
            className="size-14 shrink-0 text-primary-black/70"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {item.icon}
          </svg>
          <div className="min-w-0">
            <p className="font-albert text-[15px] font-semibold leading-5 text-primary-black">
              {item.title}
            </p>
            <p className="mx-auto mt-2 max-w-[180px] font-albert text-[12px] font-light leading-[18px] text-primary-black">
              {item.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
