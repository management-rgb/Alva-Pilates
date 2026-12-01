"use client";

import { useEffect, useState } from "react";
import { ensureMindbodyHealcodeScript } from "../lib/mindbodyHealcode";

const widgetHtml = (serviceId: string) =>
  `<healcode-widget data-version="0.2" data-link-class="healcode-gift-card-text-link" data-site-id="129106" data-mb-site-id="5747916" data-service-id="${serviceId}" data-bw-identity-site="true" data-type="gift-card-link" data-inner-html="Buy Now"></healcode-widget>`;

/**
 * Burgundy "Buy a Gift Card" button; the Mindbody healcode widget is laid
 * transparently over it so the click opens Mindbody's gift card flow.
 */
export default function MindbodyGiftCardButton({ serviceId = "100055" }: { serviceId?: string }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void ensureMindbodyHealcodeScript().then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="pricing-card-cta-buy mt-3 w-full">
      <span className="bf-btn bf-btn--solid w-full">Buy a Gift Card</span>
      {ready ? (
        <div
          className="pricing-card-cta-buy-overlay"
          style={{ height: "100%", overflow: "hidden" }}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: widgetHtml(serviceId) }}
        />
      ) : null}
    </div>
  );
}
