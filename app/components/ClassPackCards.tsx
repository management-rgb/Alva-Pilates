"use client";

import MindbodyCheckoutLink from "./MindbodyCheckoutLink";
import { useBlackFridayActive } from "./blackfriday/useBlackFridayActive";
import { getPackOffersForPricing } from "../lib/groupClassPricing";

const PACK_IDS: Record<string, string> = {
  "5-Class Pack": "100004",
  "10-Class Pack": "100005",
  "20-Class Pack": "100006",
};

/** Standard class packs; the Black Friday pack cards take over while that promo is live. */
export default function ClassPackCards() {
  const bfActive = useBlackFridayActive();
  if (bfActive) return null;

  return (
    <section id="group-packages" className="bf-section scroll-mt-32" aria-labelledby="packs-heading">
      <span id="class-packs" className="block scroll-mt-32" aria-hidden />
      <div className="bf-section__head">
        <p className="bf-eyebrow bf-eyebrow--dark">Class packs</p>
        <h2 id="packs-heading" className="bf-section__title font-display">
          Flexible packs, no commitment.
        </h2>
        <p className="bf-section__body">
          Flexible packs for drop-in frequency or a regular, unhurried practice.
        </p>
      </div>
      <div className="bf-grid bf-grid--packs">
        {getPackOffersForPricing().map((p) => {
          const featured = p.title === "20-Class Pack";
          const id = PACK_IDS[p.title];
          const perClass = p.note.match(/(\$[\d.]+)\s+per class/i)?.[1];
          const cls = `bf-btn ${featured ? "bf-btn--solid" : "bf-btn--outline"}`;
          return (
            <article key={p.title} className={`bf-card ${featured ? "bf-card--featured" : ""}`}>
              <p className="bf-card__meta">{featured ? "Best value" : "Class pack"}</p>
              <h3 className="bf-card__name font-display">{p.title}</h3>
              <div className="bf-card__price">
                <p className="bf-card__now">{p.price}</p>
              </div>
              <div className="bf-card__note">
                {perClass ? <span className="block">{perClass} per class</span> : null}
                <span className="bf-card__list">
                  <span className="bf-card__term">Valid {p.validity} from first class</span>
                  <span className="bf-card__term">No commitment · Non-member rate</span>
                </span>
              </div>
              {id ? (
                <MindbodyCheckoutLink type="pricing-link" itemId={id} className={cls}>
                  Purchase Pack
                </MindbodyCheckoutLink>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
