import "./holiday.css";

/** Solid burgundy Christmas wallpaper that replaces the hero photo while the holiday layer is on. */
export default function HolidayHeroWallpaper() {
  return (
    <div className="hol-paper" aria-hidden>
      <div className="hol-paper__pattern" />
      <div className="hol-paper__vignette" />
    </div>
  );
}
