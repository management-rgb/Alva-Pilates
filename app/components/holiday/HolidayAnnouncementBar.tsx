"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import "./holiday.css";
import { holidayCopy, isHolidayBarActive } from "./holidayConfig";

const subscribe = (onChange: () => void) => {
  // Re-check each minute so an open tab retires the bar after the party.
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};

export default function HolidayAnnouncementBar() {
  const active = useSyncExternalStore(subscribe, () => isHolidayBarActive(), () => isHolidayBarActive());
  if (!active) return null;
  return (
    <div className="hol-bar" role="region" aria-label="Soirée de Noël invitation">
      <Link href="/holiday-rsvp" className="hol-bar__inner">
        <span>{holidayCopy.announcement}</span>
        <span className="hol-bar__cta">{holidayCopy.cta}</span>
      </Link>
    </div>
  );
}
