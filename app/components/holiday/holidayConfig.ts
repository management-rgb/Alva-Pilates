/**
 * "December, with Love" seasonal layer. Everything Christmas lives in this folder.
 * To remove after the holidays: delete this folder and the four marked
 * `HOLIDAY` lines (Header.tsx, HomeBrandHero.tsx, holiday-rsvp/page.tsx x2).
 */

/** Flip to false to pull the announcement bar early (e.g. if RSVP is ever down). */
export const holidayRsvpLive = false;

/** Bar hides after the party: end of Friday Dec 18, 2026, studio time. */
export const holidayBarEndsAt = "2026-12-18T23:59:59-08:00";

export const holidayCopy = {
  announcement: "Soirée de Noël · December 18 · Alva members",
  cta: "RSVP",
  script: "December, with Love",
};

export function isHolidayBarActive(now = Date.now()) {
  return holidayRsvpLive && now <= Date.parse(holidayBarEndsAt);
}
