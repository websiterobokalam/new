import { NextResponse } from "next/server";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { Enquiry, submitEnquiry, TOPICS } from "@/lib/engage";
import { randomUUID } from "node:crypto";
import { osEnabled, osParentEnquiry, osWebsiteEnquiry, OsUnavailable, osSourceFrom, osUnavailableReply } from "@/lib/os";

/** The contact form. Stored first, acknowledged by email, routed to the right team inbox. */
export async function POST(req: Request) {
  const rl = rateLimit(`enquiry:${clientIp(req)}`, 5 * Number(process.env.RATE_LIMIT_MULTIPLIER ?? 1), 10 * 60_000);
  if (!rl.ok) return NextResponse.json({ ok: false, error: "Too many messages. Please try again shortly." }, { status: 429 });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 }); }
  // Honeypot: bots fill hidden fields. Pretend success, store nothing.
  if (typeof body.website === "string" && body.website) return NextResponse.json({ ok: true, ref: "RK-OK" });
  const p = Enquiry.safeParse(body);
  if (!p.success) {
    const fields: Record<string, string> = {};
    for (const i of p.error.issues) fields[i.path.join(".")] ??= i.message;
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields", fields }, { status: 422 });
  }
  if (osEnabled()) {
    const e = p.data, ref = `RK-${randomUUID().slice(0, 8).toUpperCase()}`;
    const { source, campaign } = osSourceFrom(req, `contact-${e.topic}`);
    try {
      // A parent with a phone number becomes an OS lead with a counsellor; everything else a website_enquiry event.
      if (e.topic === "parent" && e.phone) {
        const r = await osParentEnquiry({ parentName: e.name, phone: e.phone, email: e.email, message: `Contact form (${ref}): ${e.message}`, source, campaign }, clientIp(req));
        if (!r.ok) return NextResponse.json({ ok: false, error: typeof r.error === "object" && r.error?.message ? r.error.message : "Please check your details and try again." }, { status: r.status === 429 ? 429 : 422 });
      } else {
        await osWebsiteEnquiry({ kind: e.topic === "school" || e.topic === "partner" ? "school" : e.topic === "kalamite" ? "kalamite" : "contact", name: e.name, phone: e.phone ?? null, email: e.email, data: { ref, source, campaign, topic: TOPICS[e.topic].label, organisation: e.organisation, message: e.message } });
      }
    } catch (err) {
      if (!(err instanceof OsUnavailable)) throw err;
      console.error("os forward failed (contact)", { ref, topic: e.topic, err: err.message });
      return NextResponse.json({ ok: false, error: osUnavailableReply() }, { status: 503 });
    }
    return NextResponse.json({ ok: true, ref });
  }
  return NextResponse.json({ ok: true, ref: await submitEnquiry(p.data) });
}
