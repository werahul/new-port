import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Price } from "@/components/rates/price";
import { packages } from "@/content/rates";

/**
 * Between the work and the approach: what it costs to work together. It has no
 * `data-anchor` and is not one of the journey's stages, so the camera simply
 * takes a little longer over the same stretch of path.
 */
export function RatesBand() {
  return (
    <section id="rates" className="l-wrap l-rates" aria-labelledby="rates-band-title">
      <div className="l-rates-card" data-reveal>
        <div className="l-rates-head">
          <h2 id="rates-band-title" className="l-h3 l-rates-title">
            Like the work? Here’s what it costs.
          </h2>
          <p className="l-body">
            Starting prices for freelance projects, from a single page to a
            full-stack product.
          </p>
          <Link href="/rate-card" className="l-btn l-btn-solid">
            See the rate card
            <ArrowRight aria-hidden="true" size={16} strokeWidth={2.25} />
          </Link>
        </div>
        <ul className="l-rates-list">
          {packages.map((p) => (
            <li key={p.id}>
              <Link href={`/rate-card#${p.id}`} className="l-rate" data-tone={p.tone}>
                <span className="l-rate-name">{p.name}</span>
                <span className="l-rate-price">
                  <Price amount={p.from} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
