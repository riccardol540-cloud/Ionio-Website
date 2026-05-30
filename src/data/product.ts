import bottle from '../assets/7bc94a4fc8a01a0f67d6d526dddbda2b17cb7ed3.png'
import wordmark from '../assets/361890e948904ce3b548cb6a1f7efefa49925325.svg'

/**
 * Single source of truth for the one product the shop sells.
 * Values mirror what was previously inlined in ProductCard / MobileProductExperience.
 */
export const PRODUCT = {
  id: 'ionio-evoo-500',
  name: 'Extra Virgin Olive Oil',
  volume: '500 ml',
  priceDKK: 135,
  image: bottle,
  wordmark,
} as const

/** Format an amount in Danish kroner the way the site already writes it: "135 DKK". */
export function formatDKK(amount: number): string {
  return `${amount.toLocaleString('da-DK')} DKK`
}
