import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { STAFF_COOKIE, STAFF_LOGIN, verifySessionToken } from "../../lib/staffAuth";
import { RSVP_CAPACITY, listRsvps, rsvpStorageConfigured, type RsvpStatus } from "../../lib/holidayRsvp";
import StaffBar from "../StaffBar";
import { updateRsvpStatus } from "./actions";

export const dynamic = "force-dynamic";

const LABEL: Record<RsvpStatus, string> = { pending: "Pending", confirmed: "Confirmed", waitlisted: "Waitlisted", declined: "Not coming" };

export default async function HolidayRsvpAdmin() {
  if (!(await verifySessionToken((await cookies()).get(STAFF_COOKIE)?.value))) redirect(STAFF_LOGIN);

  if (!rsvpStorageConfigured()) {
    return (
      <div className="min-h-dvh bg-[#FAF8F4] text-[#2f2e2b]">
        <StaffBar current="/staff/holiday-rsvp" />
        <main className="mx-auto max-w-xl px-4 py-12 sm:px-6">
          <h1 className="text-3xl font-semibold">Holiday RSVPs</h1>
          <p className="mt-3 text-[#625f58]">
            No guest list is kept right now. Each RSVP is emailed to the studio inbox instead.
          </p>
        </main>
      </div>
    );
  }

  const rsvps = await listRsvps();
  const count = (s: RsvpStatus) => rsvps.filter((r) => r.status === s).length;
  const full = count("confirmed") >= RSVP_CAPACITY;
  const when = (iso: string) =>
    new Date(iso).toLocaleString("en-US", {
      timeZone: "America/Los_Angeles",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

  return (
    <div className="min-h-dvh bg-[#FAF8F4] text-[#2f2e2b]">
      <StaffBar current="/staff/holiday-rsvp" />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h1 className="text-4xl" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
          Soirée de Noël RSVPs
        </h1>
        <p className="mt-2 text-sm text-[#625f58]">Dec 18, 2026 · {rsvps.length} total · newest at the bottom</p>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(["pending", "confirmed", "waitlisted", "declined"] as const).map((s) => (
            <div key={s} className="rounded-2xl border border-[rgba(47,46,43,0.14)] bg-white px-4 py-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#625f58]">{LABEL[s]}</dt>
              <dd className="mt-1 text-3xl font-semibold">
                {count(s)}
                {s === "confirmed" && <span className="text-base font-normal text-[#625f58]"> / {RSVP_CAPACITY}</span>}
              </dd>
            </div>
          ))}
        </dl>
        {full && (
          <p className="mt-3 text-sm font-medium text-[#6b3340]">
            All {RSVP_CAPACITY} spots are confirmed. Move someone off Confirmed to free a spot.
          </p>
        )}

        <ul className="mt-6 divide-y divide-[rgba(47,46,43,0.12)] rounded-2xl border border-[rgba(47,46,43,0.14)] bg-white">
          {rsvps.length === 0 && <li className="px-4 py-6 text-sm text-[#625f58]">No RSVPs yet.</li>}
          {rsvps.map((r) => (
            <li key={r.key} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-semibold">
                  {r.name}{" "}
                  <span className="ml-1 rounded-full bg-[#ece9e3] px-2 py-0.5 text-xs font-medium capitalize text-[#625f58]">
                    {r.attending}
                  </span>
                </p>
                <p className="break-all text-sm text-[#625f58]">{r.email}</p>
                <p className="text-xs text-[#8a7d6b]">{when(r.createdAt)}</p>
              </div>
              <form action={updateRsvpStatus} className="flex shrink-0 flex-wrap gap-1.5">
                <input type="hidden" name="key" value={r.key} />
                {(["pending", "confirmed", "waitlisted", "declined"] as const).map((s) => (
                  <button
                    key={s}
                    name="status"
                    value={s}
                    disabled={r.status === s || (s === "confirmed" && full)}
                    className={`h-10 rounded-full border px-3 text-xs font-semibold disabled:cursor-default ${
                      r.status === s
                        ? "border-[#4a1f2a] bg-[#4a1f2a] text-white"
                        : "border-[rgba(47,46,43,0.2)] hover:bg-[#D8CFC4] disabled:opacity-40"
                    }`}
                  >
                    {LABEL[s]}
                  </button>
                ))}
              </form>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
