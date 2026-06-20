import type { CSSProperties } from 'react'

export type FloatCardData = { src: string; style: CSSProperties }

/**
 * Floating photo card used by the story sections.
 *
 * The whole rounded frame (`[data-drift]`) is the element that drifts/parallaxes,
 * so the image never shifts inside its own clip — that internal shift was what
 * made the earlier cards look sliced. Uniform 11/14 portrait ratio matches Figma.
 */
export function FloatCard({ card, hideClass = '' }: { card: FloatCardData; hideClass?: string }) {
  return (
    <div data-floatcard className={`pointer-events-none absolute ${hideClass}`} style={card.style}>
      <div data-drift className="aspect-[11/14] w-full overflow-hidden rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] will-change-transform">
        <img src={card.src} alt="" className="h-full w-full object-cover" />
      </div>
    </div>
  )
}
