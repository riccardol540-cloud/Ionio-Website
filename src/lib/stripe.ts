import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK || '')

export async function redirectToCheckout(quantity: number = 1) {
  const stripe = await stripePromise
  if (!stripe) return

  const priceId = import.meta.env.VITE_STRIPE_PRICE_ID
  if (!priceId) {
    console.warn('VITE_STRIPE_PRICE_ID not set')
    return
  }

  // @ts-expect-error redirectToCheckout is deprecated but still functional
  await stripe.redirectToCheckout({
    lineItems: [{ price: priceId, quantity }],
    mode: 'payment',
    successUrl: `${window.location.origin}/?success=true`,
    cancelUrl: `${window.location.origin}/product`,
  })
}
