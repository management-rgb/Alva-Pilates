"use client";

import Link from "next/link";
import MindbodyCheckoutLink from "./MindbodyCheckoutLink";

const privates = [
  { title: "Single Private", price: "$120", perSession: "", validity: "60-minute session", id: "100014" },
  { title: "3-Pack Private", was: "$360", price: "$320", perSession: "$106.67 per session", validity: "Valid 2 months", id: "100040" },
  { title: "5-Pack Private", was: "$575", price: "$500", perSession: "$100 per session", validity: "Valid 3 months", id: "100015", featured: true },
  { title: "10-Pack Private", was: "$1,100", price: "$950", perSession: "$95 per session", validity: "Valid 4 months", id: "100016" },
] as const;

const events = [
  {
    title: "Private Group Class",
    subtitle: "Up to 10 guests",
    price: "$350",
    unit: "/ session",
    detail: "50-minute custom reformer class with an instructor and exclusive studio use.",
  },
  {
    title: "Extended Private Event",
    subtitle: "90 minutes",
    price: "$500",
    unit: "/ session",
    detail: "Includes class plus a guided stretch or wellness experience.",
  },
  {
    title: "Corporate / Wellness Series",
    subtitle: "Multi-session",
    price: "From $1,200",
    unit: "",
    detail: "A customized program for companies, teams, or retreats.",
  },
] as const;

export default function PrivateCards() {
  return (
    <>
      <section
        id="private-training"
        className="bf-section scroll-mt-32"
        style={{ maxWidth: "76rem" }}
        aria-labelledby="private-heading"
      >
        <div className="bf-section__head">
          <p className="bf-eyebrow bf-eyebrow--dark">Private training</p>
          <h2 id="private-heading" className="bf-section__title font-display">
            One-on-one, by design.
          </h2>
          <p className="bf-section__body">
            Focused, personalized coaching on the reformer. Mon–Fri 11 AM–4 PM, weekends by appointment.
          </p>
        </div>
        <div className="bf-grid bf-grid--packs bf-grid--four">
          {privates.map((p) => {
            const featured = "featured" in p && p.featured;
            return (
              <article key={p.title} className={`bf-card ${featured ? "bf-card--featured" : ""}`}>
                <p className="bf-card__meta">{featured ? "Best value" : "Private training"}</p>
                <h3 className="bf-card__name font-display">{p.title}</h3>
                <div className="bf-card__price">
                  {"was" in p ? (
                    <p className="bf-card__was">
                      <span className="sr-only">Regular price </span>
                      <s>{p.was}</s>
                    </p>
                  ) : null}
                  <p className="bf-card__now">{p.price}</p>
                </div>
                <div className="bf-card__note">
                  {p.perSession ? <span className="block">{p.perSession}</span> : null}
                  <span className="bf-card__list">
                    <span className="bf-card__term">{p.validity}</span>
                    <span className="bf-card__term">Personalized 1:1 programming</span>
                  </span>
                </div>
                <MindbodyCheckoutLink
                  type="pricing-link"
                  itemId={p.id}
                  className={`bf-btn ${featured ? "bf-btn--solid" : "bf-btn--outline"}`}
                >
                  Book Private Training
                </MindbodyCheckoutLink>
              </article>
            );
          })}
        </div>
      </section>

      <section id="private-events" className="bf-section scroll-mt-32" aria-labelledby="events-heading">
        <div className="bf-section__head">
          <p className="bf-eyebrow bf-eyebrow--dark">Studio rentals</p>
          <h2 id="events-heading" className="bf-section__title font-display">
            Private events &amp; experiences.
          </h2>
          <p className="bf-section__body">Host your next gathering in our Valencia studio.</p>
        </div>
        <div className="bf-grid bf-grid--packs">
          {events.map((e) => (
            <article key={e.title} className="bf-card">
              <p className="bf-card__meta">{e.subtitle}</p>
              <h3 className="bf-card__name font-display">{e.title}</h3>
              <div className="bf-card__price">
                <p className="bf-card__now">
                  {e.price}
                  {e.unit ? <span className="bf-card__per">{e.unit}</span> : null}
                </p>
              </div>
              <p className="bf-card__note">{e.detail}</p>
              <Link href="/contact" className="bf-btn bf-btn--outline">
                Inquire to book
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
