import { NextResponse } from "next/server";
import { EMAIL_PATTERN, RSVP_ATTENDING, addRsvp, rsvpStorageConfigured, type RsvpAttending } from "../../lib/holidayRsvp";

export const dynamic = "force-dynamic";

function escapeHtml(v: string) {
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Best-effort heads-up to the studio inbox; never blocks or fails the guest's RSVP. */
async function notifyAdmin(name: string, email: string, attending: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.JOIN_TEAM_TO_EMAIL;
  if (!apiKey || !to) return;
  const from = process.env.JOIN_TEAM_FROM_EMAIL ?? "Alva Pilates <onboarding@resend.dev>";
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((a) => a.trim()),
        reply_to: email,
        subject: `Soirée de Noël RSVP (${attending}): ${name}`,
        html: `<div style="font-family:Arial,sans-serif;font-size:15px"><p><strong>${escapeHtml(name)}</strong> (${escapeHtml(email)}) answered <strong>${escapeHtml(attending)}</strong>.</p><p>Review and confirm on the staff page: /staff/holiday-rsvp</p></div>`,
        text: `${name} (${email}) answered ${attending}.\nReview and confirm at /staff/holiday-rsvp`,
      }),
    });
    if (!response.ok) console.error("Holiday RSVP: notify failed", response.status);
  } catch (error) {
    console.error("Holiday RSVP: notify failed", error);
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  // Honeypot — real visitors never see or fill this field.
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";

  const attending = body.attending as RsvpAttending;
  if (!RSVP_ATTENDING.includes(attending)) {
    return NextResponse.json({ error: "Please let us know if you can make it." }, { status: 400 });
  }
  if (!name || !email) {
    return NextResponse.json({ error: "Please fill in your name and email." }, { status: 400 });
  }
  if (name.length > 100 || email.length > 200 || !EMAIL_PATTERN.test(email.replace(/\s+/g, ""))) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!rsvpStorageConfigured()) {
    console.error("Holiday RSVP: Redis env vars are not set");
    return NextResponse.json(
      { error: "RSVPs are temporarily unavailable. Please email us instead." },
      { status: 500 },
    );
  }

  try {
    // A repeat RSVP for the same email is stored once; the guest still sees success.
    const cleanEmail = email.replace(/\s+/g, "");
    const isNew = await addRsvp({
      name,
      email: cleanEmail,
      createdAt: new Date().toISOString(),
      attending,
      status: attending === "no" ? "declined" : "pending",
    });
    if (isNew) await notifyAdmin(name, cleanEmail, attending);
  } catch (error) {
    console.error("Holiday RSVP: save failed", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
