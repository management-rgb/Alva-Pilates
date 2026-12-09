import "./holiday.css";
import { PineSprig } from "./HolidayArt";

/** Ivory invitation card with one burgundy ribbon at the top. */
export default function HolidayInvitationCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="hol-card w-full max-w-md">
      <span className="hol-ribbon" aria-hidden />
      <PineSprig className="hol-card__sprig" />
      {children}
    </div>
  );
}
