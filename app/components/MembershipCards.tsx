"use client";

import { useState } from "react";
import Link from "next/link";
import MindbodyCheckoutLink from "./MindbodyCheckoutLink";
import { foundingMemberCopy } from "../lib/foundingMemberCopy";
import {
  formatCommitmentTerm,
  formatMonthlyPrice,
  formatPerClassPrice,
  getDefaultCommitment,
  getPerClassPrice,
  getTierBenefits,
  membershipTiers,
  type MembershipTier,
} from "../lib/membershipPricing";

function MembershipCard({ tier }: { tier: MembershipTier }) {
  const defaultOption = getDefaultCommitment(tier);
  const [selectedId, setSelectedId] = useState(defaultOption.id);
  const selected = tier.commitments.find((c) => c.id === selectedId) ?? defaultOption;
  const featured = Boolean(tier.badge);
  const perClass =
    tier.classesPerMonth === null
      ? null
      : `${formatPerClassPrice(getPerClassPrice(tier, selected))} per class`;
  const btnClass = `bf-btn ${featured ? "bf-btn--solid" : "bf-btn--outline"}`;

  return (
    <article className={`bf-card ${featured ? "bf-card--featured" : ""}`}>
      <p className="bf-card__meta">{tier.badge ?? "Membership"}</p>
      <h3 className="bf-card__name font-display">{tier.name}</h3>
      <p className="bf-card__meta">{tier.frequency}</p>

      {tier.commitments.length > 1 ? (
        <div className="bf-tabs bf-tabs--sm" role="radiogroup" aria-label={`${tier.name} commitment length`}>
          {tier.commitments.map((o) => (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={o.id === selected.id}
              aria-selected={o.id === selected.id}
              className="bf-tab"
              onClick={() => setSelectedId(o.id)}
            >
              {formatCommitmentTerm(o.months)}
            </button>
          ))}
        </div>
      ) : null}

      <div className="bf-card__price">
        {tier.regularPrice ? (
          <p className="bf-card__was">
            <span className="sr-only">Regular price </span>
            <s>{formatMonthlyPrice(tier.regularPrice)}</s>
          </p>
        ) : null}
        <p className="bf-card__now">
          {formatMonthlyPrice(selected.monthlyPrice)}
          <span className="bf-card__per">/month</span>
        </p>
      </div>

      <div className="bf-card__note">
        {perClass ? <span className="block">{perClass}</span> : null}
        <span className="bf-card__list">
          <span className="bf-card__term">{selected.commitmentLabel}</span>
          {getTierBenefits(tier).map((b) => (
            <span key={b} className="bf-card__term">
              {b}
            </span>
          ))}
        </span>
      </div>

      {selected.serviceId ? (
        <MindbodyCheckoutLink type="contract-link" itemId={selected.serviceId} className={btnClass}>
          {tier.ctaLabel}
        </MindbodyCheckoutLink>
      ) : selected.purchaseUrl ? (
        <Link href={selected.purchaseUrl} className={btnClass}>
          {tier.ctaLabel}
        </Link>
      ) : (
        <Link href="/contact" className={btnClass}>
          {tier.ctaLabel}
        </Link>
      )}
    </article>
  );
}

export default function MembershipCards() {
  return (
    <section id="memberships" className="bf-section scroll-mt-32" style={{ maxWidth: "76rem" }} aria-labelledby="memberships-heading">
      <span id="founding-pricing" className="block scroll-mt-32" aria-hidden />
      <div className="bf-section__head">
        <p className="bf-eyebrow bf-eyebrow--dark">Memberships</p>
        <h2 id="memberships-heading" className="bf-section__title font-display">
          Practice with us every week.
        </h2>
        <p className="bf-section__body">
          {foundingMemberCopy.pricingStripBody} Auto-renews monthly. Pause or cancel with 14-day notice.
        </p>
      </div>
      <div className="bf-grid bf-grid--packs bf-grid--four">
        {membershipTiers.map((tier) => (
          <MembershipCard key={tier.id} tier={tier} />
        ))}
      </div>
      <p className="bf-terms">
        Started with an intro offer? Join Core or higher within 7 days of your intro expiring and we&apos;ll credit your
        intro purchase toward your first membership payment.
      </p>
    </section>
  );
}
