"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { STAFF_COOKIE, verifySessionToken } from "../../lib/staffAuth";
import {
  RSVP_CAPACITY,
  RSVP_STATUSES,
  listRsvps,
  setRsvpStatus,
  type RsvpStatus,
} from "../../lib/holidayRsvp";

export async function updateRsvpStatus(formData: FormData) {
  if (!(await verifySessionToken((await cookies()).get(STAFF_COOKIE)?.value))) return;
  const key = String(formData.get("key") ?? "");
  const status = String(formData.get("status") ?? "") as RsvpStatus;
  if (!key || !RSVP_STATUSES.includes(status)) return;

  if (status === "confirmed") {
    const all = await listRsvps();
    const already = all.find((r) => r.key === key)?.status === "confirmed";
    const confirmed = all.filter((r) => r.status === "confirmed").length;
    if (!already && confirmed >= RSVP_CAPACITY) return; // never exceed capacity
  }
  await setRsvpStatus(key, status);
  revalidatePath("/staff/holiday-rsvp");
}
