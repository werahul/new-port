import { formatAmount } from '@/content/rates'

/**
 * A price. The rupee sign is its own element because it sits outside the
 * fonts' Latin subset: the home page sets it in the system face rather than
 * download a second font file for one glyph.
 */
export function Price({ amount, suffix = '+' }: { amount: number; suffix?: string }) {
  return (
    <>
      <span className="l-inr">₹</span>
      {formatAmount(amount)}
      {suffix}
    </>
  )
}
